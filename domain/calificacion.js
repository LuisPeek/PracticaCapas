import ValidationType from "../errorsCatch/errorType";
import ValidationDefinite from "../errorsCatch/errorUndefined";
import Materia from "./materia.js";

export default class Calificacion {
    constructor({materia,nota,fecha}){
        if(!materia || !nota || !fecha){
            throw new ValidationDefinite();
        }
        if(!(materia instanceof Materia) || typeof nota !== "number" || typeof fecha !== "string"){
            throw new ValidationType();
        }
        this.id=crypto.randomUUID;
        this.materia = materia;
        this.nota = nota;
        this.fecha = fecha;
    }
    

}