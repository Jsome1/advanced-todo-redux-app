import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { translations } from "../../constants/translations";

export default function TodoStats() {
  const items = useSelector((state) => state.todos.items);
  const lang = useSelector((state) => state.todos.lang || "ka");
  const t = translations[lang];

  const stats = useMemo(() => {
    const total = items.length;
    const completed = items.filter((item) => item.completed).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percentage };
  }, [items]);

  if (stats.total === 0) return null;

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-4 text-sm text-slate-600">
      <div className="flex justify-between items-center mb-2.5 font-medium">
        <div className="flex gap-4">
          <span>{t.totalTasks}: <strong className="text-slate-800">{stats.total}</strong></span>
          <span>{t.doneTasks}: <strong className="text-indigo-600">{stats.completed}</strong></span>
        </div>
        <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md">{stats.percentage}%</span>
      </div>
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-indigo-600 h-full transition-all duration-500 ease-out"
          style={{ width: `${stats.percentage}%` }}
        />
      </div>
    </div>
  );
}