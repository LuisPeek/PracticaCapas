import Alumno from "../domain/alumno.js";
import AlumnoRepository from "../repositories/alumnoRepository.js";


class AlumnoService {
    constructor(alumnoRepository = new AlumnoRepository){
        this.alumnoRepository = alumnoRepository;
    }
    

    findAll(){
        return  this.alumnoRepository.findAll()
    }

    save(datosAlumno){
        this.validarLegajoDisponible(datosAlumno.legajo)
        const alumno =  new Alumno({
            nombre:datosAlumno.nombre,
            apellido:datosAlumno.apellido,
            legajo:datosAlumno.legajo,
            carrera:datosAlumno.carrera
        })
        
        return this.alumnoRepository.save(alumno)
    }

    async validarLegajoDisponible(legajo){
     const legajoFind =  await this.alumnoRepository.alumnoLegajo(legajo)
      if(legajoFind !== undefined){
            throw new Error("Este legajo ya se encuentra en la base de datos :v");
        }
    }
}


export default AlumnoService;