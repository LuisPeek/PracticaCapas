import Alumno from "../domain/alumno.js";
import ValidationInstace from "../errorsCatch/errorInstace.js";
import alumnosStatic from "../staticDB/alumnoStatic.js";
import { getCliente } from "../dataBase/connectionDB.js";

const AlumnoShecma = getCliente().db("PracticaDesarrollo").collection("Alumno")

class AlumnoRepository {
    constructor(){
        this.alumnos  = AlumnoShecma
    }

    async findAll(){
        const alumnos = await this.alumnos.find().toArray()
       
        return alumnos
    }

    async save(alumno){
        const alumnoSave = await this.alumnos.insertOne(alumno)
        console.log(alumnoSave)
        return alumnoSave

    }

    async alumnoLegajo(legajo){
        const alumnoEncontrado = await this.alumnos.findOne({legajo: legajo}) 

        return alumnoEncontrado
    }

}

export default AlumnoRepository;