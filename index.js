// =======Node.js=====

// const http = require('http');

// const server = http.createServer((req,res)=>{
//     console.log(req.headers);
//     res.writehead(200, {"content-type":"text/html"});
//     res.end("<h1> hello mern </h1>");
// })

// server.listen(5000, "localhost", ()=>{
//     console.log("server running");
    
// })


// =====express.js=====

const express = require("express");
const homeContoller = require("./contollers/homeContollers");
const check = require("./middleware/homeMiddleware");
const app = express()

app.use("/home",check, homeContoller)

app.listen(5000, ()=>{
    console.log("server running");
    
})