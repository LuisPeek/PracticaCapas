import ValidationInstace from "../errorsCatch/errorInstace.js";
import ValidationType from "../errorsCatch/errorType.js";
import ValidationDefinite from "../errorsCatch/errorUndefined.js";

export default class Alumno {
    
    constructor({nombre,apellido,legajo, carrera}){

        if(!nombre || !apellido || !legajo ){
            throw new ValidationDefinite();
        }
        if(typeof nombre !== "string" || typeof apellido !== "string" || typeof legajo !== "number"){
            throw new ValidationType();
        }
        this.nombre= nombre;
        this.apellido= apellido;
        this.legajo = legajo;
        this.materia = [];
        this.carrera = carrera;
    }
}
