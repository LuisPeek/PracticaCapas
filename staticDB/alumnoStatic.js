import Alumno from "../domain/alumno.js";

const alumnosStatic = [
    new Alumno({nombre:"Juan", apellido:"Pérez",legajo: 101}),
    new Alumno({nombre:"María", apellido:"Gómez",legajo: 102}),
    new Alumno({nombre:"Carlos", apellido:"López",legajo: 103}),
    new Alumno({nombre:"Pedro", apellido:"Fernández",legajo: 104}),
    new Alumno({nombre:"Ana", apellido:"Rodríguez",legajo: 105})
];

export default alumnosStatic