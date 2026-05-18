import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "./features/todos/todosSlice";
import TodoForm from "./features/todos/TodoForm";
import TodoStats from "./features/todos/TodoStats";
import TodoFilters from "./features/todos/TodoFilters";
import TodoList from "./features/todos/TodoList";

export default function App() {
  const dispatch = useDispatch();
  const lang = useSelector((state) => state.todos.lang || "ka");

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 relative">
      <div className="absolute top-6 right-6 flex bg-white p-1 rounded-xl border border-slate-100 shadow-sm z-50 text-xs font-semibold">
        <button
          onClick={() => dispatch(setLanguage("ka"))}
          className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
            lang === "ka" ? "bg-slate-100 text-slate-800" : "text-slate-400 hover:text-slate-600"
          }`}
        >
          GE
        </button>
        <button
          onClick={() => dispatch(setLanguage("en"))}
          className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
            lang === "en" ? "bg-slate-100 text-slate-800" : "text-slate-400 hover:text-slate-600"
          }`}
        >
          EN
        </button>
      </div>

      <div className="max-w-md mx-auto">
        <TodoForm />
        <TodoStats />
        <TodoFilters />
        <TodoList />
      </div>
    </div>
  );
}