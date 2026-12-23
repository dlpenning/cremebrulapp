import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static values = { pollpath: String, csrf: String };
    static targets = ['square', 'error', 'bingo', 'distance', 'players'];

    connect() {
        this.request = null;
        this.playersHtml = null;
        this.setBusy(false);
        this.timer = window.setInterval(() => this.refresh(), 2000);
        this.resizeObserver = new ResizeObserver(() => this.fitText());
        this.resizeObserver.observe(this.element);
        this.fitText();
        document.fonts?.ready.then(() => {
            if (this.element.isConnected) this.fitText();
        });
        this.refresh();
    }

    disconnect() {
        window.clearInterval(this.timer);
        this.resizeObserver.disconnect();
        this.request?.abort();
        this.request = null;
    }

    refresh() {
        if (!document.hidden && !this.request) return this.load(this.pollpathValue);
    }

    toggle(event) {
        if (this.busy) return;
        this.request?.abort();
        this.setBusy(true);
        return this.load(event.currentTarget.dataset.togglePath, 'POST');
    }

    async load(path, method = 'GET') {
        const request = new AbortController();
        this.request = request;
        const timeout = window.setTimeout(() => request.abort(), 10000);
        try {
            const response = await fetch(path, {
                method,
                cache: 'no-store',
                credentials: 'same-origin',
                signal: request.signal,
                headers: { Accept: 'application/json', ...(method === 'POST' ? { 'X-CSRF-Token': this.csrfValue } : {}) },
            });
            if (!response.ok || response.redirected) throw new Error('Bingo request failed');
            const data = await response.json();
            if (!Array.isArray(data.options) || data.options.length !== this.squareTargets.length
                || !data.options.every((option) => Number.isSafeInteger(option.id) && typeof option.text === 'string' && typeof option.crossedOff === 'boolean')
                || new Set(data.options.map((option) => option.id)).size !== this.squareTargets.length
                || !this.squareTargets.every((square) => data.options.some((option) => option.id === Number(square.dataset.optionId)))
                || !Number.isSafeInteger(data.bingoCount) || data.bingoCount < 0 || data.bingoCount > 12
                || !Number.isSafeInteger(data.distanceToBingo) || data.distanceToBingo < 0 || data.distanceToBingo > 5
                || typeof data.playersHtml !== 'string') {
                throw new Error('Invalid bingo response');
            }
            if (this.request === request) {
                for (const square of this.squareTargets) {
                    const option = data.options.find((item) => item.id === Number(square.dataset.optionId));
                    square.setAttribute('aria-pressed', String(option.crossedOff));
                    square.title = option.text;
                    square.querySelector('[data-bingo-card-label]').textContent = option.text;
                }
                const hasBingo = data.bingoCount > 0;
                const bingoText = hasBingo ? `BINGO${data.bingoCount > 1 ? ` x${data.bingoCount}` : ''}` : '';
                if (this.bingoTarget.textContent !== bingoText) this.bingoTarget.textContent = bingoText;
                this.bingoTarget.classList.toggle('hidden', !hasBingo);
                this.distanceTarget.textContent = `${data.distanceToBingo} tot Bingo`;
                this.distanceTarget.classList.toggle('hidden', hasBingo);
                // This fragment is rendered by Twig, which escapes all player names.
                if (this.playersHtml !== data.playersHtml) {
                    this.playersTarget.innerHTML = data.playersHtml;
                    this.playersHtml = data.playersHtml;
                }
                this.fitText();
                this.errorTarget.textContent = '';
            }
        } catch {
            if (this.request === request) {
                this.errorTarget.textContent = method === 'POST'
                    ? 'De wijziging kon niet worden bevestigd. De kaart wordt opnieuw opgehaald.'
                    : 'De kaart kon niet worden opgehaald. We proberen het opnieuw.';
            }
        } finally {
            window.clearTimeout(timeout);
            if (this.request === request) {
                this.request = null;
                this.setBusy(false);
            }
        }
    }

    setBusy(busy) {
        this.busy = busy;
        this.element.setAttribute('aria-busy', String(busy));
        this.squareTargets.forEach((square) => { square.disabled = busy; });
    }

    fitText() {
        for (const square of this.squareTargets) {
            const label = square.querySelector('[data-bingo-card-label]');
            if (!label.clientWidth || !label.clientHeight) continue;
            let size = Math.min(16, Math.max(10, square.clientWidth * 0.16));
            label.style.fontSize = `${size}px`;
            while (size > 1 && (label.scrollHeight > label.clientHeight || label.scrollWidth > label.clientWidth)) {
                size -= 0.5;
                label.style.fontSize = `${size}px`;
            }
        }
    }
}
