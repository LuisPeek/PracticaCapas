import express from "express"
import alumnoRouter from "./alumnoRouter.js";


const router = express.Router()



router.use("/alumnos", alumnoRouter);

export default router;