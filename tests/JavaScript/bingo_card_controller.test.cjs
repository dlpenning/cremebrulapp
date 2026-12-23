const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { resolve } = require('node:path');

const source = readFileSync(resolve(__dirname, '../../assets/controllers/bingo_card_controller.js'), 'utf8')
    .replace("import { Controller } from '@hotwired/stimulus';", 'class Controller {}')
    .replace('export default class', 'class BingoCard');

function fixture() {
    const calls = [];
    const intervals = new Map();
    const timeouts = new Map();
    const document = { hidden: false };
    let timerId = 0;
    let disconnected = false;
    const Controller = runInNewContext(`${source}\nBingoCard`, {
        AbortController, document,
        ResizeObserver: class { observe() {} disconnect() { disconnected = true; } },
        window: {
            setInterval(fn, delay) { intervals.set(++timerId, { fn, delay }); return timerId; },
            clearInterval(id) { intervals.delete(id); },
            setTimeout(fn) { timeouts.set(++timerId, fn); return timerId; },
            clearTimeout(id) { timeouts.delete(id); },
        },
        fetch(path, options) {
            return new Promise((resolve, reject) => calls.push({ path, options, resolve, reject }));
        },
    });
    const controller = new Controller();
    const squares = Array.from({ length: 25 }, (_, index) => {
        const label = { textContent: `Event ${index + 1}`, clientWidth: 80, clientHeight: 80, scrollWidth: 80, scrollHeight: 80, style: {} };
        return {
            dataset: { optionId: String(index + 1), togglePath: `/options/${index + 1}/toggle` },
            attributes: { 'aria-pressed': 'false' }, disabled: false,
            setAttribute(key, value) { this.attributes[key] = value; },
            querySelector() { return label; }, clientWidth: 90,
        };
    });
    Object.assign(controller, {
        pollpathValue: '/state', csrfValue: 'token', squareTargets: squares,
        errorTarget: { textContent: '' }, element: { setAttribute() {}, isConnected: true },
    });
    return { controller, calls, intervals, timeouts, document, squares, disconnected: () => disconnected };
}

const response = (crossed = [], text = 'Event') => ({
    ok: true, redirected: false,
    json: async () => ({ options: Array.from({ length: 25 }, (_, index) => ({
        id: index + 1, text: `${text} ${index + 1}`, crossedOff: crossed.includes(index + 1),
    })) }),
});

test('a toggle uses CSRF, waits for confirmation, and cannot be overwritten by an older poll', async () => {
    const { controller, calls, squares } = fixture();
    const poll = controller.refresh();
    const toggle = controller.toggle({ currentTarget: squares[0] });
    assert.equal(calls[0].options.signal.aborted, true);
    assert.equal(calls[1].options.method, 'POST');
    assert.equal(calls[1].options.headers['X-CSRF-Token'], 'token');
    assert.equal(squares[0].attributes['aria-pressed'], 'false');
    assert.ok(squares.every((square) => square.disabled));
    controller.toggle({ currentTarget: squares[1] });
    controller.refresh();
    assert.equal(calls.length, 2);

    calls[1].resolve(response([1]));
    await toggle;
    assert.equal(squares[0].attributes['aria-pressed'], 'true');
    assert.ok(squares.every((square) => !square.disabled));
    calls[0].resolve(response());
    await poll;
    assert.equal(squares[0].attributes['aria-pressed'], 'true');
});

test('polling updates shared selections and text, skips hidden tabs, and cleans up on disconnect', async () => {
    const { controller, calls, squares, intervals, document, disconnected } = fixture();
    controller.connect();
    assert.equal([...intervals.values()][0].delay, 2000);
    assert.equal(calls[0].options.cache, 'no-store');
    calls[0].resolve(response([2, 4], 'Updated'));
    await new Promise(setImmediate);
    assert.equal(squares[1].attributes['aria-pressed'], 'true');
    assert.equal(squares[3].title, 'Updated 4');
    assert.equal(squares[3].querySelector().textContent, 'Updated 4');
    document.hidden = true;
    controller.refresh();
    assert.equal(calls.length, 1);
    document.hidden = false;
    const poll = controller.refresh();
    controller.disconnect();
    assert.equal(calls[1].options.signal.aborted, true);
    assert.equal(intervals.size, 0);
    assert.equal(disconnected(), true);
    calls[1].resolve(response([1]));
    await poll;
    assert.equal(squares[0].attributes['aria-pressed'], 'false');
});

test('failed writes retain confirmed state and never retry a toggle automatically', async () => {
    const { controller, calls, squares } = fixture();
    const toggle = controller.toggle({ currentTarget: squares[0] });
    calls[0].reject(new Error('Network failed'));
    await toggle;
    assert.equal(squares[0].attributes['aria-pressed'], 'false');
    assert.equal(controller.busy, false);
    assert.notEqual(controller.errorTarget.textContent, '');
    const poll = controller.refresh();
    assert.equal(calls[1].options.method, 'GET');
    calls[1].resolve(response([1]));
    await poll;
    assert.equal(squares[0].attributes['aria-pressed'], 'true');
    assert.equal(controller.errorTarget.textContent, '');
});

test('login redirects and incomplete or duplicate option sets cannot replace the card state', async () => {
    for (const result of [
        { ok: false }, { ok: true, redirected: true },
        { ok: true, json: async () => ({ options: [] }) },
        { ok: true, json: async () => ({ options: Array(25).fill({ id: 1, text: 'Repeated', crossedOff: true }) }) },
    ]) {
        const { controller, calls, squares } = fixture();
        const toggle = controller.toggle({ currentTarget: squares[0] });
        calls[0].resolve(result);
        await toggle;
        assert.ok(squares.every((square) => square.attributes['aria-pressed'] === 'false'));
        assert.equal(controller.busy, false);
        assert.notEqual(controller.errorTarget.textContent, '');
    }
});

test('a timeout unlocks the squares and allows the next poll', async () => {
    const { controller, calls, timeouts, squares } = fixture();
    const toggle = controller.toggle({ currentTarget: squares[0] });
    calls[0].options.signal.addEventListener('abort', () => calls[0].reject(new Error('Aborted')));
    [...timeouts.values()][0]();
    await toggle;
    assert.equal(controller.request, null);
    assert.equal(controller.busy, false);
    assert.equal(timeouts.size, 0);
});
