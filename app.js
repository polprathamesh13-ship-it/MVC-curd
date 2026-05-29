const express = require('express')
const mongoose = require("mongoose")
require('dns').setServers(['8.8.8.8', '1.1.1.1']);//important for dns
require("dotenv/config")
const empRoute = require("./routes/empRoutes")

const app = express()

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("home")
})

app.use("/api/emp",empRoute)

app.listen(5000)


async function db() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.STATES.connected);
    } catch (error) {
        console.log(error.message);
    }
}

db()
