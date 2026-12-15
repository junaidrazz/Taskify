import React from 'react'


const TaskTable = ({tasks, onDelete, onEdit}) => {
    return (
        <div className='px-4 mt-4'>
        <div className="bg-white rounded-lg overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className='border-b'>
                        <th className='p-3'>Title</th>
                        <th className='p-3'>Priority</th>
                        <th className='p-3'>Status</th>
                        <th className='p-3'>Due Date</th>
                        <th className='p-3'>Actions</th>
                    </tr>

                </thead>
            <tbody>
            {
                tasks.map((task) =>
                    <tr key={task._id} className='border-b'>
                        <td className='p-3'>{task.title}</td>
                        <td className='p-3'>{task.priority}</td>
                        <td className='p-3'>{task.status}</td>
                        <td className='p-3'>{new Date(task.dueDate).toDateString()}</td>
                        <td className='p-3'><div className="flex gap-2"><button onClick={()=>onEdit(task)} className='hover:bg-amber-500 p-2 px-4 rounded-lg'>Edit</button><button onClick={()=>onDelete(task)} className='hover:bg-red-600 text-black hover:text-white p-2 px-4 rounded-lg'>Delete</button></div></td>
                    </tr>
                )
            }
            </tbody>
            </table>
        </div>
    </div>
    )
}

export default TaskTable