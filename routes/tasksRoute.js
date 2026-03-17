import express from "express"
const router = express.Router()

import {
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask
} from '../controllers/tasks.js'

router.get("/", getAllTasks)
router.post("/createTask", createTask)
router.route('/:id').get(getTask).patch(updateTask).delete(deleteTask)


export default router
