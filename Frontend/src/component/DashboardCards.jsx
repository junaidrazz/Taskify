import React from 'react'

const DashboardCards = ({stats}) => {
  return (
    <div>
        <h1 className="font-bold text-3xl mt-4 px-2 text-white">Dashboard</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 px-2 gap-3 mt-4'>
            <div className='flex-1 p-4  rounded-lg bg-white'>
                <h2 className='font-bold text-gray-800 text-2xl'>{stats.Total_Tasks || 0}</h2>
                <h1  className='text-lg text-gray-800 font-semibold'>Total Tasks</h1>
            </div>
            <div className='flex-1 p-4  rounded-lg bg-white'>
                <h2 className='font-bold text-gray-800 text-2xl'>{stats.In_Progress || 0}</h2>
                <h1  className='text-lg text-gray-800 font-semibold'>Tasks in Progress</h1>
            </div>
            <div className='flex-1 p-4  rounded-lg bg-white'>
                <h2 className='font-bold text-gray-800 text-2xl'>{stats.Completed || 0}</h2>
                <h1  className='text-lg text-gray-800 font-semibold'>Completed Tasks</h1>
            </div>
            <div className='flex-1 p-4  rounded-lg bg-white'>
                <h2 className='font-bold text-gray-800 text-2xl'>{stats.Pending || 0}</h2>
                <h1  className='text-lg text-gray-800 font-semibold'>Pending</h1>
            </div>
        </div>
    </div>
  )
}

export default DashboardCards