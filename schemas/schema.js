
const mongoose = require("mongoose")

const NoteBookSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    written_by:{
        type:String,
        required:true
    },
    number_of_pages:{
        type:Number,
        required:true
    },
    created_At:{
        type:Date,
        default:Date.now
    }
})

const model = mongoose.model("Notes",NoteBookSchema)

module.exports = model