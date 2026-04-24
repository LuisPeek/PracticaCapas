import ValidationInstace from "../errorsCatch/errorInstace.js";
import ValidationType from "../errorsCatch/errorType.js";
import ValidationDefinite from "../errorsCatch/errorUndefined.js";
import Calificacion from "./calificacion.js";
class Alumno {
    
    constructor({nombre,apellido,legajo}){

        if(!nombre || !apellido || !legajo ){
            throw new ValidationDefinite();
        }
        if(typeof nombre !== "string" || typeof apellido !== "string" || typeof legajo !== "number"){
            throw new ValidationType() ;
        }
        this.nombre= nombre;
        this.apellido= apellido;
        this.legajo = legajo;
        this.calificaciones = [];
    }

    agregarCalificacion(cali){
        if(!cali || !(cali instanceof Calificacion)){
            throw ValidationInstace();
        }
        this.calificaciones.push(cali);

    }
}


const michael = new Alumno ({nombre:"michael", apellido:"Peek", legajo:220});
console.log("se creo correctamente ", michael );