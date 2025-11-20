import express from "express"
import { createNote,getNoteById, deleteNote, getAllNotes, updateNote } from "../controllers/notesControllers.js";

const router=express.Router();

router.get("/",getAllNotes)
router.get("/:id",getNoteById)

router.post("/",createNote)
router.put("/:id",updateNote)
router.delete("/:id", deleteNote);


export default router



// // status code
// /// 200 success ok
// // 201 created new resoursce successfully created
// // 300 redirection
// // 400 bad 

