import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['list', 'row', 'prototype', 'count', 'notice'];

    connect() {
        this.saving = false;
        // Never reuse an index after removing a row, including after validation errors.
        this.nextIndex = Math.max(-1, ...Array.from(this.listTarget.querySelectorAll('textarea')).map((field) => {
            return Number(field.name.match(/\[options\]\[(\d+)\]/)?.[1] ?? -1);
        })) + 1;
        this.updateCount();
        this.blockUnload = (event) => {
            if (this.saving) return;
            event.preventDefault();
            event.returnValue = '';
        };
        window.addEventListener('beforeunload', this.blockUnload);
        this.restore = () => { this.saving = false; };
        window.addEventListener('pageshow', this.restore);
    }

    disconnect() {
        window.removeEventListener('beforeunload', this.blockUnload);
        window.removeEventListener('pageshow', this.restore);
    }

    add() {
        const html = this.prototypeTarget.innerHTML.replaceAll('__name__', String(this.nextIndex++));
        this.listTarget.insertAdjacentHTML('beforeend', html);
        this.updateCount();
        this.rowTargets.at(-1)?.querySelector('textarea').focus();
    }

    remove(event) {
        const row = event.currentTarget.closest('[data-bingo-editor-target="row"]');
        const next = row.nextElementSibling ?? row.previousElementSibling;
        row.remove();
        this.updateCount();
        next?.querySelector('textarea').focus();
    }

    updateCount() {
        const filled = this.rowTargets.filter((row) => row.querySelector('textarea').value.trim() !== '').length;
        this.countTarget.textContent = `${filled} / 25 · ${filled < 25 ? 'Concept' : 'Speelbaar'}`;
    }

    save() {
        // Saving should leave without the unsaved-changes warning.
        this.saving = true;
    }
}
