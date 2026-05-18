import TodoForm from './features/todos/TodoForm'
import TodoList from './features/todos/TodoList'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-8">
        <header className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
            პროდუქტიულობა
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            მართე შენი დავალებები და ჩანაწერები
          </p>
        </header>
        <TodoForm />
        <TodoList />
      </div>
    </div>
  )
}

export default App