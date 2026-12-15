const express = require("express")
const {createTask, getTasks, getTasksById, updateTasks, deleteTask, getTaskStats} = require("../controllers/task")

const router = express.Router()

router.post("/", createTask)
router.get("/", getTasks)
router.get("/stats", getTaskStats)
router.get("/:id", getTasksById)
router.put("/:id", updateTasks)
router.delete("/:id", deleteTask)

module.exports = router