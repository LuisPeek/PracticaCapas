import ValidationType from "../errorsCatch/errorType.js";
import ValidationDefinite from "../errorsCatch/errorUndefined.js";

export default class Materia {
    constructor({id , name}){
        if(!id || !name){
            throw new ValidationDefinite();
        }
        if(typeof id !== "number"|| typeof name !== "string"){
            throw new ValidationType();
        }
        this.id= id;
        this.name= name;
    }
}


