import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['input', 'preview'];

    connect() {
        this.originalSource ??= this.previewTarget.getAttribute('src');
        this.updatePreview();
    }

    disconnect() {
        this.cancelRead();
        this.restorePreview();
    }

    updatePreview() {
        this.cancelRead();

        const file = this.inputTarget.files[0];

        if (!file) {
            this.restorePreview();
            return;
        }

        // Read the selected image even when the browser supplies no MIME type.
        // The form validates the actual image type and size on the server.
        const reader = new FileReader();
        this.reader = reader;
        reader.onload = () => {
            if (this.reader !== reader) return;

            this.previewTarget.src = reader.result;
            this.reader = null;
        };
        reader.onerror = () => {
            if (this.reader !== reader) return;

            this.reader = null;
            this.restorePreview();
        };
        reader.readAsDataURL(file);
    }

    reset() {
        this.inputTarget.value = '';
        this.cancelRead();
        this.restorePreview();
    }

    restorePreview() {
        if (this.previewTarget.getAttribute('src') !== this.originalSource) {
            this.previewTarget.src = this.originalSource;
        }
    }

    cancelRead() {
        if (this.reader?.readyState === FileReader.LOADING) {
            this.reader.abort();
        }

        this.reader = null;
    }
}
