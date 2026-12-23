const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { resolve } = require('node:path');

const source = readFileSync(resolve(__dirname, '../../assets/controllers/stat_controls_controller.js'), 'utf8')
    .replace("import { Controller } from '@hotwired/stimulus';", 'class Controller {}')
    .replace('export default class', 'class StatControls');

function fixture() {
    const calls = [];
    const intervals = new Map();
    const timeouts = new Map();
    const document = { hidden: false };
    let timerId = 0;
    const Controller = runInNewContext(`${source}\nStatControls`, {
        AbortController,
        document,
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
    Object.assign(controller, {
        pollpathValue: '/value', incrpathValue: '/increment', decrpathValue: '/decrease', csrfValue: 'token',
        valueTarget: { textContent: '10' }, errorTarget: { textContent: '' },
        buttonTargets: [{ disabled: false }, { disabled: false }],
        element: { setAttribute() {} },
    });
    return { controller, calls, intervals, timeouts, document };
}

const response = (value) => ({ ok: true, redirected: false, json: async () => ({ value }) });

test('a click waits for the database response and ignores an older poll', async () => {
    const { controller, calls } = fixture();
    const poll = controller.refresh();
    const change = controller.increase();

    assert.equal(calls[0].options.signal.aborted, true);
    assert.equal(calls[1].options.method, 'POST');
    assert.equal(calls[1].options.headers['X-CSRF-Token'], 'token');
    assert.equal(controller.valueTarget.textContent, '10');
    assert.equal(controller.buttonTargets.every((button) => button.disabled), true);
    controller.decrease();
    controller.refresh();
    assert.equal(calls.length, 2);

    calls[1].resolve(response(12));
    await change;
    assert.equal(controller.valueTarget.textContent, 12);
    assert.equal(controller.busy, false);

    // Simulate a response that arrives despite the fetch being aborted.
    calls[0].resolve(response(10));
    await poll;
    assert.equal(controller.valueTarget.textContent, 12);
});

test('polling uses uncached reads and skips hidden tabs and overlapping requests', async () => {
    const { controller, calls, intervals, document } = fixture();
    controller.connect();
    assert.equal([...intervals.values()][0].delay, 2000);
    assert.equal(calls[0].options.method, 'GET');
    assert.equal(calls[0].options.cache, 'no-store');
    controller.refresh();
    assert.equal(calls.length, 1);
    calls[0].resolve(response(15));
    await new Promise(setImmediate);
    assert.equal(controller.valueTarget.textContent, 15);
    document.hidden = true;
    controller.refresh();
    assert.equal(calls.length, 1);
    document.hidden = false;
    const poll = controller.refresh();
    calls[1].resolve(response(16));
    await poll;
    assert.equal(controller.valueTarget.textContent, 16);
    controller.disconnect();
    assert.equal(intervals.size, 0);
});

test('write failure keeps the confirmed number, unlocks buttons, and never retries the write', async () => {
    const { controller, calls } = fixture();
    const change = controller.decrease();
    calls[0].reject(new Error('Network failed'));
    await change;
    assert.equal(controller.valueTarget.textContent, '10');
    assert.notEqual(controller.errorTarget.textContent, '');
    assert.equal(controller.buttonTargets.some((button) => button.disabled), false);
    const poll = controller.refresh();
    assert.equal(calls[1].options.method, 'GET');
    calls[1].resolve(response(9));
    await poll;
    assert.equal(controller.valueTarget.textContent, 9);
    assert.equal(controller.errorTarget.textContent, '');
});

test('HTTP errors, login redirects and malformed values cannot replace the count', async () => {
    for (const result of [
        { ok: false },
        { ok: true, redirected: true },
        response('11'),
    ]) {
        const { controller, calls } = fixture();
        const change = controller.increase();
        calls[0].resolve(result);
        await change;
        assert.equal(controller.valueTarget.textContent, '10');
        assert.equal(controller.busy, false);
        assert.notEqual(controller.errorTarget.textContent, '');
    }
});

test('disconnect aborts requests and prevents responses from a previous connection being applied', async () => {
    const { controller, calls, intervals, timeouts } = fixture();
    controller.connect();
    const change = controller.increase();
    controller.disconnect();
    assert.equal(calls[1].options.signal.aborted, true);
    assert.equal(intervals.size, 0);
    controller.connect();
    assert.equal(controller.busy, false);
    calls[1].resolve(response(11));
    await change;
    assert.equal(controller.valueTarget.textContent, '10');
    calls[0].resolve(response(10));
    calls[2].resolve(response(12));
    await new Promise(setImmediate);
    assert.equal(controller.valueTarget.textContent, 12);
    assert.equal(timeouts.size, 0);
    controller.disconnect();
});

test('a timed-out request unlocks the component for the next poll', async () => {
    const { controller, calls, timeouts } = fixture();
    const change = controller.increase();
    calls[0].options.signal.addEventListener('abort', () => calls[0].reject(new Error('Aborted')));
    [...timeouts.values()][0]();
    await change;
    assert.equal(controller.busy, false);
    assert.equal(controller.request, null);
    assert.equal(controller.valueTarget.textContent, '10');
    assert.equal(timeouts.size, 0);
});
