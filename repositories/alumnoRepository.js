import Alumno from "../domain/alumno.js";
import ValidationInstace from "../errorsCatch/errorInstace.js";
import alumnosStatic from "../staticDB/alumnoStatic.js";

class AlumnoRepository {
    constructor(){
        this.alumnos = alumnosStatic;
        this.nextId = 1;
    }
    findAll(){
        
        return this.alumnos;
    }

    save(alumno){
        this.validarAlumno(alumno)

        

    }

    validarAlumno(alumno){
        if(!(alumno instanceof Alumno)){
            throw new ValidationInstace();
        }
    }
    legajoDisponible(legajo){
        let  encontrado =  this.alumnos.find((alumno) => alumno.legajo == legajo)
        console.log(encontrado)
        return encontrado;
    }

}

export default AlumnoRepository;