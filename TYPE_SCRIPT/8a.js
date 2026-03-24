const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");


const app = express();


app.use(cookieParser());
app.use(session({
    secret:'secretkey',
    resave:false,
    saveUninitialized:true
}));


app.get('/',(req,res)=>{
    if(req.session.views){
        req.session.views++;
        res.send('Views: '+req.session.views);
    }
    else{
        req.session.views=1;
        res.send('Welcome to the session');
    }
});


app.listen(6000,()=>{
    console.log("Server is running on port 5000");
});


//npm install express cookie-parser express-session mongoose bcryptjs
