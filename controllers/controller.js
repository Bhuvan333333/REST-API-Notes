const mongoose = require("mongoose")

const Notes = require("../schemas/schema")

const createNotes = async (req,res)=>{
    try{
        const {name,written_by,number_of_pages} = req.body
        if(!name,!written_by,!number_of_pages){
            res.status(400).json({
                success:false,
                Message:"All Fileds are Required"
            })
        }
        const createNotes = await Notes.create({
            name,
            written_by,
            number_of_pages
        })
        res.status(201).json({
            success:true,
            Message:"Note Book created Successfully",
            data:createNotes
        })
    }catch(e){
    res.status(500).json({
        success:false,
        Message:"Someting Went Wrong Please Try Again Later"
    })

}   
}

const getAllNotes = async (req,res)=>{
  try{
   const getAllNotes = await Notes.find({})
   res.status(200).json({
    success:true,
    data:getAllNotes
   }) 
  }catch{
    res.send(500).json({
        success:false,
        Message:"Someting Went Wrong Please Try Again Later"
    })

  }
  
}
const getById = async (req,res)=>{
    const getById = req.params.id
    if(!(mongoose.Types.ObjectId.isValid(getById))){
        res.status(400).json({
            success:false,
            Message:"To see the Note By Id. Please Pass the Correct Id"
        })
    }
    const getNotesById = await Notes.findById(getById)
    if(!(getNotesById)){
        res.status(404).json({
            success:false,
            Message:`Notes With the Id ${getById} Was Not Found`
        })
    } 
    res.status(200).json({
        success : true,
        Message : "Book Found",
        data : getNotesById 
    })
}
const UpdateNotes = async (req,res)=>{
    try{
        const noteId = req.params.id
        const updateData = req.body
        if(!(mongoose.Types.ObjectId.isValid(noteId))){
            res.status(400).json({
                success:false,
                Message:"Pass the Correct Id to Update the Notes By Id."
            })
        }
        const updatedNote  = await Notes.findByIdAndUpdate(noteId,updateData,{new:true})
        if(!updatedNote){
            res.status(400).json({
                success:false,
                Message :`Note with ID ${noteId} not found`
            })
        }
        res.status(200).json({
            success:true,
            message: "Note updated successfully",
            data:updatedNote 
        })
    }catch(e){
        res.status(500).json({
        success:false,
        Message:"Someting Went Wrong Please Try Again Later"
    })
    }
}
const deleteNotes = async (req,res)=>{
    try{
        const noteId = req.params.id
        if(!(mongoose.Types.ObjectId.isValid(noteId))){
            res.status(400).json({
                success:false,
                Message:"Pass the Correct Id to Delete the Note By Id"
            })
        }
        const deleteNote = await Notes.findByIdAndDelete(noteId)
        if(!(deleteNote)){
            res.status(400).json({
                success:false,
                Message:`The Note With the ${noteId} Id was Not Found`
            })
        }
        res.status(200).json({
            success:true,
            Message:"Note Deleted",
            data:deleteNote
        })}catch(e){
            res.status(500).json({
            success:false,
            Message:"Someting Went Wrong Please Try Again Later"
        })
        }
}
module.exports = {createNotes,getAllNotes,getById,UpdateNotes,deleteNotes}
