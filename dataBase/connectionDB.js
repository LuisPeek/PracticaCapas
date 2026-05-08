import { MongoClient } from "mongodb";
import dotenv from "dotenv"

dotenv.config()

const USER= process.env.NAMEDB
const PASS= process.env.PASSWORD
const URLMONGOd = process.env.MONGODURL
const URL =  `mongodb+srv://${USER}:${PASS}@${URLMONGOd}`
const client = new MongoClient(URL)

export async function connectionDB() {
    try {
        await client.connect()
        console.log("Conectada la Base de datos ")
    } catch (err) {
        console.error(" Error")
    }
    
}

export function getCliente (){
    return client
}