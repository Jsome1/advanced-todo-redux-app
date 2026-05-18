import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: JSON.parse(localStorage.getItem('todos')) || [],
}

export const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload)
      localStorage.setItem('todos', JSON.stringify(state.items))
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload)
      localStorage.setItem('todos', JSON.stringify(state.items))
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((todo) => todo.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
        localStorage.setItem('todos', JSON.stringify(state.items))
      }
    },
  },
})

export const { addTodo, deleteTodo, toggleTodo } = todosSlice.actions

export default todosSlice.reducer