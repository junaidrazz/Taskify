import React from 'react'

const TaskFilters = ({ searchTerm, setSearchTerm, priorityFilter, setPriorityFilter, statusFilter, setStatusFilter, sortOrder, setSortOrder, onReset }) => {
    return (
        <div className="px-4 mt-4 text-white">
            <div>
                <h1 className="text-3xl font-bold mt-4">Filter Tasks</h1>
                <input className="flex w-full p-3 mt-4 text-gray-800 bg-white rounded-lg" type="text" placeholder='Search tasks...' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <div className='grid grid-cols-2 gap-2'>
                <div>
                    <label className='font-semibold text-xl'>Priority</label>
                    <select className='bg-white text-gray-800 w-full mt-2 p-2 border-2 border-white rounded-lg' value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                        <option value="All">All Priorities</option>
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                    </select>
                </div>
                <div>
                    <label className='font-semibold text-xl'>Status</label>
                    <select className='bg-white text-gray-800 w-full mt-2 p-2 border-2 border-white rounded-lg' value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="All">All Statuses</option>
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                    </select>
                </div>
                <div className="col-span-2">
                    <label className="font-semibold text-xl">Sort By</label>
                    <select
                        className="bg-white text-gray-800 w-full mt-2 p-2 border-2 border-white rounded-lg"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="dueEarliest">Due Date Earliest First</option>
                        <option value="dueLatest">Due Date Latest First</option>
                    </select>
                </div>
                <button
                    onClick={onReset}
                    className='flex items-center justify-center font-semibold text-xl mt-4 bg-amber-500 p-3 rounded-lg'
                >
                    Reset Filters
                </button>
            </div>
        </div>
    )
}

export default TaskFilters