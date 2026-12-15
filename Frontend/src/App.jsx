import React from 'react'
import Navbar from './component/Navbar'
import Sidebar from './component/Sidebar'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import AllTasks from './pages/AllTasks'
import CreateTask from './pages/CreateTask'
import CompletedTasks from './pages/CompletedTasks'


const App = () => {
  return (
    <div>
      <Navbar />
      <div className='flex flex-col md:flex-row bg-[#3F4A5A]'>
        <Sidebar />
        <div className='flex-1'>
          <Routes>
            <Route path='/' element={<Dashboard/>} />
            <Route path='/tasks' element={<AllTasks />} />
            <Route path='/create' element={<CreateTask />} />
            <Route path='/completed' element={<CompletedTasks />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App