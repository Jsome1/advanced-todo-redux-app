import { useState, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { deleteTodo, toggleTodo } from './todosSlice'
import TodoFilters from './TodoFilters'

function TodoList() {
  const todos = useSelector((state) => state.todos.items)
  const dispatch = useDispatch()

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredTodos = useMemo(() => {
    const priorityOrder = { high: 1, medium: 2, low: 3 }

    const result = todos.filter((todo) => {
      const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase())
      
      if (statusFilter === 'active') {
        return matchesSearch && !todo.completed
      }
      if (statusFilter === 'completed') {
        return matchesSearch && todo.completed
      }
      
      return matchesSearch
    })

    return result.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
  }, [todos, searchTerm, statusFilter])

  if (todos.length === 0) {
    return (
      <div className="text-center py-6">
        <p className="text-sm text-gray-400">დავალებები არ არის ნაპოვნი.</p>
      </div>
    )
  }

  const priorityColors = {
    low: 'bg-green-50 text-green-700 border-green-100',
    medium: 'bg-amber-50 text-amber-700 border-amber-100',
    high: 'bg-rose-50 text-rose-700 border-rose-100',
  }

  return (
    <div className="space-y-6 pt-2">
      <TodoFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />
      
      <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
        {filteredTodos.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-4">ასეთი დავალება არ არსებობს.</p>
        ) : (
          filteredTodos.map((todo) => (
            <div 
              key={todo.id} 
              className={`p-4 rounded-xl border border-gray-100 transition-all bg-white ${
                todo.completed ? 'opacity-60' : 'hover:border-gray-200 shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1 flex-1 min-w-0">
                  <h3 className={`text-sm font-medium text-gray-900 break-words ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                    {todo.title}
                  </h3>
                  {todo.description && (
                    <p className={`text-xs text-gray-500 break-words ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                      {todo.description}
                    </p>
                  )}
                </div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${priorityColors[todo.priority]}`}>
                  {todo.priority === 'low' ? 'დაბალი' : todo.priority === 'medium' ? 'საშუალო' : 'მაღალი'}
                </span>
              </div>
              
              <div className="flex items-center justify-end gap-3 mt-4 pt-3 border-t border-gray-50">
                <button 
                  onClick={() => dispatch(toggleTodo(todo.id))}
                  className={`text-xs font-medium cursor-pointer transition-colors ${
                    todo.completed ? 'text-gray-500 hover:text-gray-700' : 'text-indigo-600 hover:text-indigo-800'
                  }`}
                >
                  {todo.completed ? 'გააქტიურება' : 'შესრულება'}
                </button>
                <button 
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  className="text-xs font-medium text-rose-600 hover:text-rose-800 cursor-pointer transition-colors"
                >
                  წაშლა
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default TodoList