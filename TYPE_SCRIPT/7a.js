const express = require("express");
const app  = express();


app.get("/",(req,res)=>{
    res.send("Welcome to Express Routing");
});


app.get("/user/:id", (req,res)=>{
    res.send("User Id is :" + req.params.id);
});


app.get("/search", (req ,res)=>{
    res.send("Search Item :" + req.query.q);
});



app.get("/product/:category/:id",(req,res)=>{
    const {category , id} = req.params;
    res.send(`Category: ${category}, Product Id : ${id}`);
});



app.listen(3000,()=>{
    console.log("Server running on 8080");
});

//http://localhost:3000/
//http://localhost:3000/user/101
//http://localhost:3000/product/mobil.e/5001
//http://localhost:3000/search?q=expressjs