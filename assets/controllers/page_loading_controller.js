import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    show() {
        this.element.classList.add('page-loading');
        this.element.setAttribute('aria-busy', 'true');
    }

    hide() {
        this.element.classList.remove('page-loading');
        this.element.removeAttribute('aria-busy');
    }
}
