const mongoose = require("mongoose")

//connecting the Database
const databaseConnection = async ()=>{
    try{
        mongoose.connect("mongodb+srv://bhuvanprakashreddy333333:bhuvanprakashreddy333333@cluster1.945numm.mongodb.net/").then(()=>{
            console.log("Connected to MangoDB");
            
        })
    }catch(e){
        console.log("Connection Failed",e)
    }
}
module.exports = databaseConnection