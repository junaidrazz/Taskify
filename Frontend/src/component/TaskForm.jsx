import React, { useState, useEffect } from 'react'

const TaskForm = ({ taskToEdit, onTaskUpdated }) => {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [priority, setPriority] = useState("High")
    const [status, setStatus] = useState("Pending")
    const [dueDate, setDueDate] = useState("")
   

    useEffect(() => {
        if (taskToEdit) {
            setTitle(taskToEdit.title)
            setDescription(taskToEdit.description || "")
            setPriority(taskToEdit.priority)
            setStatus(taskToEdit.status)
            setDueDate(taskToEdit.dueDate ? taskToEdit.dueDate.slice(0, 10) : "")
        }
    }, [taskToEdit])

    const handleSubmit = async (e) => {
        e.preventDefault()
        const taskData = {
            title,
            description,
            priority,
            status,
            dueDate,
        }
        try {
            if (taskToEdit) {

                const response = await fetch(
                    `${import.meta.env.VITE_SERVER_URL}/api/tasks/${taskToEdit._id}`,
                    {
                        method: "PUT",
                        headers: {
                            "content-type": "application/json"
                        },
                        body: JSON.stringify(taskData)
                    }
                )

                if (!response.ok) {
                    throw new Error("Failed to update task")
                }

                const data = await response.json()
                console.log(data)
                await onTaskUpdated()

            } else {
                const response = await fetch(
                    `${import.meta.env.VITE_SERVER_URL}/api/tasks`,
                    {
                        method: "POST",
                        headers: {
                            "content-type": "application/json"
                        },
                        body: JSON.stringify(taskData)
                    }
                )
                if (!response.ok) {
                    throw new Error("Failed to save task")
                }

                const data = await response.json()
                console.log(data)
            }

            setTitle("")
            setDescription("")
            setPriority("High")
            setStatus("Pending")
            setDueDate("")

        } catch (error) {
            console.log("Error:", error)
        }
    }

    return (
        <div className="px-4 mt-4 text-white">
            <h1 className='font-bold text-3xl'>{taskToEdit ? "Edit Task" : "Create New Task"}</h1>
            <form onSubmit={handleSubmit}>
                <div className='mt-4 p-4'>
                    <label className='font-semibold text-xl'>Title</label>
                    <input className="flex bg-white text-gray-800 border-2 border-white rounded-lg w-full p-2 mt-2" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Enter task title' required />
                    <label className="flex flex-col font-semibold text-xl mt-2">Description</label>
                    <textarea className='flex bg-white text-gray-800 w-full p-4 mt-2 border-2 border-white rounded-lg' placeholder='Description' value={description} onChange={(e) => setDescription(e.target.value)}></textarea>

                </div>
                <div className='grid grid-cols-2 gap-2'>
                    <div>
                        <label className='font-semibold text-xl'>Priority</label>
                        <select className='bg-white text-gray-800 w-full mt-2 p-2 border-2 border-white rounded-lg' value={priority} onChange={(e) => setPriority(e.target.value)}>
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                        </select>
                    </div>
                    <div>
                        <label className='font-semibold text-xl'>Status</label>
                        <select className='bg-white text-gray-800 w-full mt-2 p-2 border-2 border-white rounded-lg' value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                        </select>
                    </div>
                </div>
                <div className='flex flex-col mt-4'>
                    <label className='font-semibold text-xl'>Due Date</label>
                    <input className="bg-white text-gray-800 w-full mt-2 p-2 border-2 border-white rounded-lg" type="date" placeholder='select a date' value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                    <button type="submit" className='flex items-center justify-center font-semibold text-xl mt-4 bg-amber-500 p-3 rounded-lg'>{taskToEdit ? "Update Task" : "Create Task"}</button>
                </div>
            </form>

        </div>
    )
}

export default TaskForm