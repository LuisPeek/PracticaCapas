import express from "express";


const app = express();

app.use(express.json());


///request 
///response
app.get("/", (req,res)=>{
    res.json({
        status: "ok"
    })
})


app.listen(3000, ()=>{
    console.log("listen en el port 3000")
})