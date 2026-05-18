function TodoFilters({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }) {
  return (
    <div className="space-y-4">
      <div>
        <input
          type="text"
          placeholder="ძებნა სათაურით..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
        />
      </div>
      <div className="flex p-1 bg-gray-100 rounded-xl">
        <button 
          onClick={() => setStatusFilter('all')}
          className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
            statusFilter === 'all' 
              ? 'bg-white text-gray-900 shadow-sm' 
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          ყველა
        </button>
        <button 
          onClick={() => setStatusFilter('active')}
          className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
            statusFilter === 'active' 
              ? 'bg-white text-gray-900 shadow-sm' 
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          მიმდინარე
        </button>
        <button 
          onClick={() => setStatusFilter('completed')}
          className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
            statusFilter === 'completed' 
              ? 'bg-white text-gray-900 shadow-sm' 
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          შესრულებული
        </button>
      </div>
    </div>
  )
}

export default TodoFilters