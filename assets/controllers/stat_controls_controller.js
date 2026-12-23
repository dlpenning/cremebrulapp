import { Controller } from '@hotwired/stimulus';

/* stimulusFetch: 'lazy' */
export default class extends Controller {
    static values = {
        incrpath: String,
        decrpath: String,
        pollpath: String,
        csrf: String,
    };

    static targets = ['value', 'button', 'error'];

    connect() {
        this.request = null;
        this.setBusy(false);
        this.errorTarget.textContent = '';
        this.timer = window.setInterval(() => this.refresh(), 2000);
        this.refresh();
    }

    disconnect() {
        window.clearInterval(this.timer);
        this.request?.abort();
        this.request = null;
    }

    refresh() {
        if (!document.hidden && !this.request) {
            return this.load(this.pollpathValue);
        }
    }

    increase() {
        return this.change(this.incrpathValue);
    }

    decrease() {
        return this.change(this.decrpathValue);
    }

    change(path) {
        if (this.busy) {
            return;
        }

        // A pending poll must never overwrite the response to this change.
        this.request?.abort();
        this.setBusy(true);
        return this.load(path, 'POST');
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
                headers: {
                    Accept: 'application/json',
                    ...(method === 'POST' ? { 'X-CSRF-Token': this.csrfValue } : {}),
                },
            });

            if (!response.ok || response.redirected) {
                throw new Error('Counter request failed');
            }

            const data = await response.json();
            if (!Number.isSafeInteger(data.value)) {
                throw new Error('Invalid counter response');
            }

            if (this.request === request) {
                this.valueTarget.textContent = data.value;
                this.errorTarget.textContent = '';
            }
        } catch {
            if (this.request === request) {
                this.errorTarget.textContent = method === 'POST'
                    ? 'De wijziging kon niet worden bevestigd. De teller wordt opnieuw opgehaald.'
                    : 'De teller kon niet worden opgehaald. We proberen het opnieuw.';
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
        this.buttonTargets.forEach((button) => { button.disabled = busy; });
    }
}
