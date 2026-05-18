import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter, setSearchQuery } from "./todosSlice";
import { translations } from "../../constants/translations";

export default function TodoFilters() {
  const dispatch = useDispatch();
  const { filter, searchQuery, lang } = useSelector((state) => state.todos);
  const t = translations[lang || "ka"];

  return (
    <div className="space-y-4 mb-6">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        placeholder={t.searchPlaceholder || "მოძებნე დავალება..."}
        className="w-full px-4 py-3 rounded-2xl border border-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all bg-white"
      />

      <div className="flex bg-slate-100/80 p-1 rounded-2xl border border-slate-200/40">
        {["all", "pending", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => dispatch(setFilter(f))}
            className={`flex-1 px-3 py-2 text-xs font-medium rounded-xl capitalize transition-all cursor-pointer ${
              filter === f
                ? "bg-white text-indigo-600 shadow-sm font-semibold"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {t[f]}
          </button>
        ))}
      </div>
    </div>
  );
}