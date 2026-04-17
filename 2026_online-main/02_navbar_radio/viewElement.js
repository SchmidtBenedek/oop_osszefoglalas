class ViewElement {
    /**
     * @type {string}
     */
    #id;
    /**
     * @type {HTMLDivElement}
     */
    #div;

    
    get id() {
        return this.#id;
    }

    get div() {
        return this.#div;
    }

    /**
     * 
     * @param {string} id 
     */
    constructor(id) {
        this.#id = id;
        this.#div = document.createElement("div");
        this.#div.id = id;
        this.#div.classList.add("hidden");
    }

    appendTo(parent) {
        parent.appendChild(this.#div);
    }

   

    activate(id) {
        if (this.#id === id) {
            this.#div.classList.remove("hidden");
        } 
        else 
        {
            this.#div.classList.add("hidden");
        }
    }
}

export {ViewElement}