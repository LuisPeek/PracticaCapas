import Alumno from "../domain/alumno.js";
import AlumnoRepository from "../repositories/alumnoRepository.js";
import {number, z} from "zod"
const ALUMNOSCHEMA = z.object({
            nombre:z.string(),
            apellido:z.string(),
            legajo:number()
        }) 

class AlumnoService {
    constructor(alumnoRepository = new AlumnoRepository){
        this.alumnoRepository = alumnoRepository;
    }
    

    findAll (){

        return  this.alumnoRepository.findAll()
    }

    create(datosAlumno){
        this.validarLegajoDisponible(datosAlumno.legajo)
        const alumno =  new Alumno({
            nombre:datosAlumno.nombre,
            apellido:datosAlumno.apellido,
            legajo:datosAlumno.legajo
        })

        return this.alumnoRepository.save(alumno)
    }

    validarAlumno(datosAlumno){
      
    
        return datosAlumno

    }
    validarLegajoDisponible(legajo){
     const legajoFind = this.alumnoRepository.legajoDisponible(legajo)
      if(legajoFind !== undefined){
            throw new Error("Este legajo ya se encuentra en la base de datos :v");
        }
    }
}


export default AlumnoService;