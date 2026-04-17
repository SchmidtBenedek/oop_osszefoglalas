import { ParentViewElement } from "./parentViewElement.js";

class classB extends ParentViewElement{
    constructor(id){
        super(id)
        const content = document.createElement('div')
        content.textContent = "ChildA"
        this.div.appendChild(content)
    }
}

export {classB}