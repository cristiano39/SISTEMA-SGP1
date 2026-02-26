
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req,res)=> res.send("API rodando"));

app.listen(3003, ()=> console.log("Servidor ok"));
