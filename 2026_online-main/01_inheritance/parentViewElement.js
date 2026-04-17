class ParentViewElement{
    /**
     * @type {string}
     */
    #id

    /**
     * @type {HTMLDivElement}
     */
    #div

    get div(){
        return this.#div
    }
    /**
     * 
     * @param {string} id 
     */
    constructor(id){
        this.#id = id
        this.#div = document.createElement('div')
        this.#div.id = this.#id
        this.#div.classList.add('card')

        const head = document.createElement('div')
        head.classList.add('head')
        head.textContent = 'id:' + this.#id

        this.#div.appendChild(head)
    }

    /**
     * 
     * @param {HTMLElement} parent 
     */
    appendTo(parent){
        parent.appendChild(this.#div)
    }


}

export {ParentViewElement}