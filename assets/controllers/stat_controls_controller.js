import { Controller } from '@hotwired/stimulus';

/*
* The following line makes this controller "lazy": it won't be downloaded until needed
* See https://symfony.com/bundles/StimulusBundle/current/index.html#lazy-stimulus-controllers
*/

/* stimulusFetch: 'lazy' */
export default class extends Controller {

    static values = {
        incrpath: String,
        decrpath: String,
        count: Number,
    }

    static targets = ['value']

    async decrease() {

        this.lock();
        // Pre-update
        const currentValue = this.countValue;
        const newValue = currentValue - 1;
        this.updateValue(newValue)

        // Propper Update
        const path = this.decrpathValue;

        const res = await fetch(path, {})
        const json = await res.json();

        this.unlock()
    }

    updateValue(newValue) {
        console.log('Yes!')

        this.valueTarget.innerHTML = newValue;
        this.countValue = newValue;
    }

    isLocked = 0;

    lock() {

        console.log('Locked');
        this.isLocked++
        if (this.isLocked === 1) {
            window.addEventListener('beforeunload', this.__lock_function);
        }
    }

    unlock() {

        console.log('Unlocked');

        this.isLocked--;
        if (this.isLocked <= 0) {
            window.removeEventListener('beforeunload', this.__lock_function);
            this.isLocked = 0;
        }
    }

    __lock_function(event) {
        event.preventDefault();
        event.returnValue = '';
    }

    async increase() {

        this.lock()

        // Pre-update
        const currentValue = this.countValue;
        const newValue = currentValue + 1;
        this.updateValue(newValue)


        // Rewrite propper
        const path = this.incrpathValue;
        const res = await fetch(path, {})
        const json = await res.json();

        this.unlock()

    }
    initialize() {
        // Called once when the controller is first instantiated (per element)

        // Here you can initialize variables, create scoped callables for event
        // listeners, instantiate external libraries, etc.
        // this._fooBar = this.fooBar.bind(this)
    }

    connect() {
        // Called every time the controller is connected to the DOM
        // (on page load, when it's added to the DOM, moved in the DOM, etc.)

        // Here you can add event listeners on the element or target elements,
        // add or remove classes, attributes, dispatch custom events, etc.
        // this.fooTarget.addEventListener('click', this._fooBar)
    }

    // Add custom controller actions here
    // fooBar() { this.fooTarget.classList.toggle(this.bazClass) }

    disconnect() {
        // Called anytime its element is disconnected from the DOM
        // (on page change, when it's removed from or moved in the DOM, etc.)

        // Here you should remove all event listeners added in "connect()"
        // this.fooTarget.removeEventListener('click', this._fooBar)
    }
}
