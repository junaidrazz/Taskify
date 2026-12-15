import React from 'react'

const DeleteConfirmation = ({onCancel, onDelete}) => {
  return (
    <div className="px-4 mt-4">
        <div className="rounded-lg bg-white p-3">
            <h1 className='text-2xl font-bold'>Delete Task?</h1>
            <p className='mt-2'>Are you sure you want to delete this task? This action cannot be undone.</p>
            <div className='flex justify-end gap-2'><button onClick={onCancel} className="hover:bg-gray-600 hover:text-white p-3 rounded-lg">Cancel</button><button onClick={onDelete} className='hover:text-white hover:bg-red-600 p-3 rounded-lg'>Delete</button></div>
        </div>
    </div>
  )
}

export default DeleteConfirmation