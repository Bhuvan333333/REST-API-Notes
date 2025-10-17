require("dotenv").config()
const express = require("express")
const databaseConnection = require("./database/db")
const route = require("./routers/routes")
// const mongoose = require("momgoose")
const app = express()

app.use(express.json())
app.use("/api/notes",route)
app.listen(process.env.PORT, ()=>{
    console.log(`server is running on the port ${process.env.PORT}`)
})
databaseConnection()