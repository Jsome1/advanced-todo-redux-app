# 🚀 Advanced Task & Note Manager (Redux Toolkit & Tailwind CSS v4)

A modern, high-performance productivity application built with React, Redux Toolkit, and the latest Tailwind CSS v4. This project focuses on efficient global state management, multi-language support, data analytics, and a premium "Modern & Clean" UI/UX design.

🔗 **Live Demo:** [advanced-todo-redux-app.vercel.app](https://advanced-todo-redux-app.vercel.app/)

## ✨ Features

- **Global State Management:** Full CRUD lifecycle of tasks (adding titles, descriptions, priorities, deadlines, deleting, and toggling status) managed centrally using Redux Toolkit slices.
- **Task Analytics & Progress:** Features a dynamic stats panel that calculates total tasks, completed counts, and completion percentage with an animated progress bar.
- **Smart Deadline Tracking (Due Dates):** Supports specific due dates for tasks, automatically flagging and styling items as "Today" or "Overdue" based on real-time date comparisons.
- **Multi-Language Support (i18n):** Features a custom, lightweight language switcher (GE / EN) powered by Redux state, avoiding heavy third-party dependencies.
- **Data Persistence (Local Storage):** Automatically syncs and persists both the task list and the active language preference to the browser's Local Storage.
- **Optimized Performance:** Real-time search and status filtering are optimized using the `useMemo` hook to prevent unnecessary component re-renders.
- **Smart Automatic Sorting:** Tasks are dynamically sorted based on their priority levels (**High ➡️ Medium ➡️ Low**), ensuring critical items always stay at the top.
- **Modern & Minimalist UI:** Built with Tailwind CSS v4 featuring sleek layouts, smooth transitions, soft shadow cards, and responsive design tailored for all device sizes.

## 🛠️ Tech Stack

- **Frontend Framework:** React (Vite environment)
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`)
- **Styling & Compilation:** Tailwind CSS v4 + PostCSS
- **Identifiers:** Native Crypto UUID API

## 🚀 Getting Started

Follow these steps to run the project locally:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Jsome1/advanced-todo-redux-app.git](https://github.com/Jsome1/advanced-todo-redux-app.git)