import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "./todosSlice";
import { translations } from "../../constants/translations";

export default function TodoForm() {
  const [text, setText] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  
  const dispatch = useDispatch();
  const lang = useSelector((state) => state.todos.lang || "ka");
  const t = translations[lang];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    dispatch(
      addTodo({
        id: crypto.randomUUID(),
        text: text.trim(),
        description: description.trim(),
        priority,
        dueDate,
        completed: false,
        createdAt: new Date().toISOString(),
      })
    );
    setText("");
    setDescription("");
    setPriority("medium");
    setDueDate("");
  };

  return (
    <div className="mb-6 text-center">
      <h1 className="text-3xl font-bold text-slate-800">{t.title}</h1>
      <p className="text-sm text-slate-400 mt-1 mb-6">{t.subtitle}</p>

      <form onSubmit={handleSubmit} className="space-y-3 text-left">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.titlePlaceholder}
          className="w-full px-4 py-3 rounded-2xl border border-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all bg-white"
        />
        
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={t.descPlaceholder}
          rows="3"
          className="w-full px-4 py-3 rounded-2xl border border-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all bg-white resize-none"
        />
        
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center justify-between p-3 bg-white rounded-2xl border border-slate-100 shadow-sm text-sm text-slate-500">
            <span className="text-xs shrink-0 mr-1">{t.priorityLabel}</span>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="bg-transparent text-slate-700 font-medium focus:outline-none cursor-pointer text-xs"
            >
              <option value="high">{t.high}</option>
              <option value="medium">{t.medium}</option>
              <option value="low">{t.low}</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-3 bg-white rounded-2xl border border-slate-100 shadow-sm text-sm text-slate-500">
            <span className="text-xs shrink-0 mr-1">{t.dueDateLabel}</span>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-transparent text-slate-700 font-medium focus:outline-none cursor-pointer text-xs uppercase"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-2xl transition-colors shadow-sm shadow-indigo-600/10 cursor-pointer"
        >
          {t.addBtn}
        </button>
      </form>
    </div>
  );
}