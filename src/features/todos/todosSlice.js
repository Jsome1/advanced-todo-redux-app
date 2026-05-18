import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: JSON.parse(localStorage.getItem("todos")) || [],
  filter: "all",
  searchQuery: "",
  lang: localStorage.getItem("app_lang") || "ka", 
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem("todos", JSON.stringify(state.items));
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
      localStorage.setItem("todos", JSON.stringify(state.items));
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
      localStorage.setItem("todos", JSON.stringify(state.items));
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setLanguage: (state, action) => {
      state.lang = action.payload;
      localStorage.setItem("app_lang", action.payload);
    }
  },
});

export const {
  addTodo,
  deleteTodo,
  toggleTodo,
  setFilter,
  setSearchQuery,
  setLanguage
} = todosSlice.actions;

export default todosSlice.reducer;