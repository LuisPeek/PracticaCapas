import AlumnoService from "../services/alumnoService.js";
import { z } from "zod"
const ALUMNOSCHEMA = z.object({
            nombre:z.string(),
            apellido:z.string(),
            legajo:z.number(),
            carrera: z.string()
        }) 

class AlumnoController{
    constructor(  productoService = new AlumnoService){
        this.alumnoService = productoService
    }
    
    findAll =  async (req, res) =>{
        try {
            
            const  resultados =  await this.alumnoService.findAll()
             res.status(200).json({
                 status:"sucess",
                 data: resultados
             })
        } catch (error) {
            res.status(500)
        }
    }

    create = async(req,res)=>{
        try {
            const body = req.body

            const result = ALUMNOSCHEMA.safeParse(body)
            if(result.error) {
            res.status(400)
            res.json(result.error.issues)
            }
            const alumnoCreadoGuardado = await this.alumnoService.save(body)
       
            res.status(201).json({
                status:"success",
                data: alumnoCreadoGuardado
            })
        } catch (error) {
           res.status(500).json({
            status:"Error",
            data: error
           })
        }
    }


} 


export default AlumnoController;