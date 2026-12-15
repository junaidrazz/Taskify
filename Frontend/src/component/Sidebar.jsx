import React from 'react'
import { Link } from "react-router-dom"

const Sidebar = () => {
  return (
    <div className='flex flex-row flex-wrap md:flex-col p-3 gap-3 bg-[#18181B] text-white w-full md:w-60 md:min-h-screen'>
        <Link to="/">▣ Dashboard</Link>
        <Link to="/tasks">☷ All Tasks</Link>
        <Link to="/create">＋ Create Task</Link>
        <Link to="/completed">✓ Completed Tasks</Link>
    </div >
    
  )
}

export default Sidebar