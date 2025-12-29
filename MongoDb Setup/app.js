const express = require('express');
const usermodel = require('./usermodel');
const app = express();

app.get("/", (req, res)=>{
    res.send("hii");
})


app.get('/create', async (req, res)=>{
    let createduser = await usermodel.create({
        name:"Adnan",
        email:"adnan@gmail.com",
        username:"adnan"
    })

    res.send(createduser);
})

app.get('/update', async (req, res)=>{
    usermodel.findOneUpdate(findone, update, {new : true})
})

app.listen(3000)