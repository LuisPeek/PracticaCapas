import ValidationDefinite from "../errorsCatch/errorUndefined.js";
import ValidationType from "../errorsCatch/errorType.js";

export default  class Profesor{
    constructor({nombre,apellido,legajo}){
        if(!nombre || !apellido || !legajo ){
            throw new ValidationDefinite();
        }
        if(typeof nombre !== "string" || typeof apellido !== "string" || typeof legajo !== "number"){
            throw new ValidationType() ;
        }
        this.nombre=nombre;
        this.apellido= apellido;
        this.legajo= legajo;
        this.cursos =  [];
    }
}