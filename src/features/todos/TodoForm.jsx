import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from './todosSlice'

function TodoForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim()) return

    const newTodo = {
      id: crypto.randomUUID(),
      title,
      description,
      priority,
      completed: false,
    }

    dispatch(addTodo(newTodo))

    setTitle('')
    setDescription('')
    setPriority('medium')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input 
          type="text" 
          placeholder="დავალების სათაური..." 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
        />
      </div>
      <div>
        <textarea 
          placeholder="აღწერა (არასავალდებულო)..." 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all h-24 resize-none"
        />
      </div>
      <div className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-xl border border-gray-200">
        <span className="text-xs font-medium text-gray-500">პრიორიტეტი:</span>
        <select 
          value={priority} 
          onChange={(e) => setPriority(e.target.value)}
          className="bg-transparent text-sm font-medium text-gray-700 focus:outline-none cursor-pointer"
        >
          <option value="low">დაბალი</option>
          <option value="medium">საშუალო</option>
          <option value="high">მაღალი</option>
        </select>
      </div>
      <button 
        type="submit"
        className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl shadow-sm transition-colors cursor-pointer"
      >
        დავალების დამატება
      </button>
    </form>
  )
}

export default TodoForm