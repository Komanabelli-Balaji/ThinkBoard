import express from 'express'
import { getAllNotes, getNoteByID, createNote, updateNote, deleteNote } from '../controllers/notesController.js'

const router = express.Router()

router.get('/', getAllNotes)
router.get('/:id', getNoteByID)
router.post('/', createNote)
router.put('/:id', updateNote) //:id is a dynamic route, id can be a variable
router.delete('/:id', deleteNote)

export default router