import dotenv from "dotenv"
import app from "./app.js";
import {connectionDB } from "./dataBase/connectionDB.js";
dotenv.config()
const port = process.env.PORT || 4000

const startServer = async()=>{
     await connectionDB()
     
     app.listen(port,async() => {
         
          console.log(`listen en el port  ${port}`)
     })
}


startServer()