import { classA } from "./classA.js";
import { classB } from "./classB.js";


const classa = new classA("childA")
const classb = new classB("childB")

classa.appendTo(document.body)
classb.appendTo(document.body)

