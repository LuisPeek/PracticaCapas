import express from "express"
import AlumnoController from "../controller/alumnoController.js";

const alumnoController = new AlumnoController()
const router = express.Router()

router.route("/")
.get((req,res)=> alumnoController.findAll(req,res))
.post((req,res) => alumnoController.create(req,res))


export default router;