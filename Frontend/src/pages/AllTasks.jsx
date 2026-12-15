import React, { useState, useEffect } from 'react'
import TaskTable from '../component/TaskTable'
import DeleteConfirmation from '../component/DeleteConfirmation'
import TaskForm from '../component/TaskForm'
import TaskFilters from "../component/TaskFilters"


const AllTasks = () => {

  const [tasks, setTasks] = useState([])
  const [selectedTask, setSelectedTask] = useState(null)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [taskToEdit, setTaskToEdit] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [priorityFilter, setPriorityFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [sortOrder, setSortOrder] = useState("newest")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [successMessage, setSuccessMessage] = useState("")


  const handleDeleteClick = (task) => {
    setSelectedTask(task)
    setShowConfirmation(true)
  }

  const handleEditClick = (task) => {
    setTaskToEdit(task)
  }

  const handleTaskUpdated = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/tasks`)
      if (!response.ok) {
        throw new Error("Failed to fetch updated tasks")
      }

      const data = await response.json()

      setTasks(data.tasks)
      setTaskToEdit(null)
      setError("")
      
    } catch (error) {
      setError(error.message)
    }

  }

  const handleCancelDelete = () => {
    setShowConfirmation(false)
    setSelectedTask(null)
  }

  const handleConfirmDelete = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/tasks/${selectedTask._id}`, {
        method: "DELETE",
      })
      if (!response.ok) {
        throw new Error("Failed to delete task")
      }

      setShowConfirmation(false);
      setSelectedTask(null);
      setError("")
      setTasks(tasks.filter((task) => task._id !== selectedTask._id))
      setSuccessMessage("Task deleted successfully!")
    } catch (error) {
      setError(error.message)
    }

  }

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/tasks`)

        if (!response.ok) {
          throw new Error("Failed to fetch tasks")
        }

        const data = await response.json()
        setTasks(data.tasks)
        setIsLoading(false)

      } catch (err) {
        setError(err.message)
        setIsLoading(false)
      }
    }

    fetchTasks()
  }, [])

  const filterTask = () => {
    return tasks
      .filter((t) => t.title.toLowerCase().includes(searchTerm.toLowerCase().trim()))
      .filter((t) => priorityFilter === "All" || t.priority === priorityFilter)
      .filter((t) => statusFilter === "All" || t.status === statusFilter)
      .sort((a, b) => {
        if (sortOrder === "oldest") return new Date(a.createdAt) - new Date(b.createdAt)
        if (sortOrder === "dueEarliest") return new Date(a.dueDate) - new Date(b.dueDate)
        if (sortOrder === "dueLatest") return new Date(b.dueDate) - new Date(a.dueDate)
        return new Date(b.createdAt) - new Date(a.createdAt)
      })
  }
  const handleReset = () => {
    setSearchTerm("")
    setPriorityFilter("All")
    setStatusFilter("All")
    setSortOrder("newest")
  }



  return (

    <div>
      {successMessage && (
        <p className="text-green-500 p-4">{successMessage}</p>
      )}

      {isLoading ? (
        <p className="text-white p-4">Loading tasks...</p>
      ) : error ? (
        <p className="text-red-500 p-4">{error}</p>
      ) : (
        <TaskTable
          tasks={filterTask()}
          onDelete={handleDeleteClick}
          onEdit={handleEditClick}
        />
      )}


      {showConfirmation && <DeleteConfirmation onCancel={handleCancelDelete} onDelete={handleConfirmDelete} />}
      {taskToEdit && <TaskForm taskToEdit={taskToEdit} onTaskUpdated={handleTaskUpdated} />}

      <TaskFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        onReset={handleReset}
      />


    </div>
  )
}

export default AllTasks