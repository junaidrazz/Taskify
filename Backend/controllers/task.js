const Task = require("../models/task.js")

const createTask = async (req, res) => {
    try {
        const { title, description, priority, status, dueDate } = req.body;

        const newTask = await Task.create({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            status: req.body.status,
            dueDate: req.body.dueDate,
        })
                                                   
        res.status(201).json({ newTask })
    }

    catch (error) {
        res.status(500).json({ message: "Server Error!" })
    }
}

const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find()

        res.status(200).json({ tasks })
    } catch (error) {
        res.status(500).json({ message: "Server Error!" })
    }

}

const getTasksById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
        if (!task) {
            return res.status(404).json({ message: "Task not Found!" })
        }

        res.status(200).json({ task })

    } catch (error) {
        res.status(500).json({ message: "Server Error!" })
    }
}

const updateTasks = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {returnDocument: "after"}
        )
        if(!task){
            return res.status(404).json({message : "Task Not Found!"})
        }

        return res.status(200).json({task})

        } catch (error) {
            res.status(500).json({ message: "Server Error!" })
        }
    
}

const deleteTask = async(req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id)

        
        if(!task){
            return res.status(404).json({message : "Task Not Found!"})
        }

        return res.status(200).json({task})

        } catch (error) {
            res.status(500).json({ message: "Server Error!" })
        }
}

const getTaskStats = async(req, res) => {
    try {
        const task = await Task.find()
        const Total_Tasks = task.length

        const Pending = task.filter((item)=>item.status === "Pending").length
        const In_Progress = task.filter((item)=>item.status === "In Progress").length
        const Completed = task.filter((item)=>item.status === "Completed").length
        
        return res.status(200).json({Total_Tasks, Pending, In_Progress, Completed})

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server Error!" })
    }
}

module.exports = {
        createTask, getTasks, getTasksById, updateTasks, deleteTask, getTaskStats, 
    }