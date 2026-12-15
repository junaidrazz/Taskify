import React, { useState, useEffect } from 'react'
import TaskTable from '../component/TaskTable'

const CompletedTasks = () => {
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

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
      } catch (error) {
        setError(error.message)
        setIsLoading(false)
      }

    }

    fetchTasks()
  }, [])
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  )
  return (
    <div>
      {isLoading ? (
        <p>Loading tasks...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <TaskTable tasks={completedTasks} />
      )}
    </div>
  )
}

export default CompletedTasks