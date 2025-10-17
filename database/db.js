require("dotenv").config()
const mongoose = require("mongoose")

//connecting the Database
const databaseConnection = async ()=>{
    try{
        mongoose.connect(process.env.MONGOSE_URL
        ).then(()=>{
            console.log("Connected to MangoDB");
            
        })
    }catch(e){
        console.log("Connection Failed",e)
    }
}
module.exports = databaseConnection