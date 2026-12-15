import React, { useState, useEffect } from 'react'
import DashboardCards from '../component/DashboardCards'


const Dashboard = () => {
  const [stats, setStats] = useState({})
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState("")

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/tasks/stats`)
        if (!response.ok) {
          throw new Error("Failed to fetch stats")
        }
        const data = await response.json()

      setStats(data)
      setIsLoading(false)
      } catch (error) {
        setError(error.message)
        setIsLoading(false)
      }
      
    }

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

    fetchStats()
    fetchTasks()
  }, [])

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  return (
    <div>
      <DashboardCards stats={stats} />
      <div className="mt-6 px-2">
        <h2 className="text-2xl font-bold text-white mb-4">
          Recently Created Tasks
        </h2>
        {recentTasks.length === 0 ? (
          <p className="text-white">No tasks available.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg text-gray-800">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-3">Title</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Due Date</th>
                </tr>
              </thead>

              <tbody>
                {recentTasks.map((task) => (
                  <tr key={task._id} className="border-b">
                    <td className="p-3">{task.title}</td>
                    <td className="p-3">{task.priority}</td>
                    <td className="p-3">{task.status}</td>
                    <td className="p-3">
                      {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : "No due date"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard