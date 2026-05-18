import React, { useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "./todosSlice";
import { translations } from "../../constants/translations";

export default function TodoList() {
  const dispatch = useDispatch();
  const { items, filter, searchQuery, lang } = useSelector((state) => state.todos);
  const t = translations[lang || "ka"];

  const priorityWeight = { high: 3, medium: 2, low: 1 };

  const filteredAndSortedTodos = useMemo(() => {
    return items
      .filter((todo) => {
        const matchesFilter =
          filter === "all" ||
          (filter === "completed" && todo.completed) ||
          (filter === "pending" && !todo.completed);

        const matchesSearch = todo.text
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);
  }, [items, filter, searchQuery]);

  const getPriorityBadgeColor = (p) => {
    switch (p) {
      case "high": return "bg-rose-50 text-rose-600 border-rose-100";
      case "medium": return "bg-amber-50 text-amber-600 border-amber-100";
      case "low": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      default: return "bg-slate-50 text-slate-600";
    }
  };

  const getDateBadgeStyle = (dateStr, isCompleted) => {
    if (!dateStr) return { text: t.noDate, className: "text-slate-400" };
    if (isCompleted) return { text: dateStr, className: "text-slate-400 line-through" };

    const today = new Date().toISOString().split("T")[0];
    if (dateStr === today) {
      return { text: t.today, className: "text-amber-500 font-semibold" };
    }
    if (dateStr < today) {
      return { text: `${t.overdue} (${dateStr})`, className: "text-rose-500 font-semibold" };
    }
    return { text: dateStr, className: "text-slate-500" };
  };

  if (filteredAndSortedTodos.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
        <p className="text-sm text-slate-400 font-medium">{t.noTasks}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {filteredAndSortedTodos.map((todo) => {
        const dateBadge = getDateBadgeStyle(todo.dueDate, todo.completed);
        
        return (
          <div
            key={todo.id}
            className={`flex items-start justify-between p-4 bg-white rounded-2xl border transition-all ${
              todo.completed ? "border-slate-100 bg-slate-50/50" : "border-slate-100 hover:border-slate-200/80 shadow-sm"
            }`}
          >
            <div className="flex items-start gap-3.5 flex-1 min-w-0 mt-0.5">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
                className="w-4 h-4 rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500/20 mt-1 cursor-pointer"
              />
              <div className="flex-1 min-w-0">
                <span
                  className={`text-sm font-medium block truncate ${
                    todo.completed ? "line-through text-slate-400" : "text-slate-700"
                  }`}
                >
                  {todo.text}
                </span>
                
                {todo.description && (
                  <span
                    className={`text-xs block mt-0.5 break-words ${
                      todo.completed ? "line-through text-slate-300" : "text-slate-400"
                    }`}
                  >
                    {todo.description}
                  </span>
                )}

                <span className={`text-[11px] block mt-1.5 font-medium ${dateBadge.className}`}>
                  📅 {dateBadge.text}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 ml-4 shrink-0">
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${getPriorityBadgeColor(todo.priority)}`}>
                {t[todo.priority]}
              </span>
              <button
                onClick={() => dispatch(deleteTodo(todo.id))}
                className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}