const express = require("express")
const route = express.Router()

const {createNotes,getAllNotes,getById,UpdateNotes,deleteNotes} = require("../controllers/controller")

route.get("/getAll",getAllNotes);
route.get("/getById/:id",getById);
route.post("/create",createNotes);
route.put("/update/:id",UpdateNotes)
route.delete("/delete/:id",deleteNotes)

module.exports = route