# Task Manager

A modern task management application built with React and Redux Toolkit. The application helps users organize their daily tasks, manage priorities, track deadlines, and monitor their productivity through an intuitive interface.

## Features

- **Task Management** — create, edit, delete, and mark tasks as completed.
- **Task Categories** — organize tasks into Study, Work, Personal, and Other categories.
- **Priority Levels** — assign High, Medium, or Low priority to tasks.
- **Due Dates** — set and display task deadlines.
- **Search** — quickly find tasks by title or description.
- **Filtering** — filter tasks by category and priority.
- **Pagination** — navigate through tasks with four items per page.
- **Task Statistics** — track total, active, and completed tasks, as well as the overall completion rate.
- **Clear Completed Tasks** — remove all completed tasks with a single click.
- **Light and Dark Themes** — switch between themes according to user preferences.
- **Persistent Storage** — automatically save tasks and theme preferences in local storage.
- **Form Validation** — validate user input and display helpful error messages.
- **Modal Windows** — edit existing tasks without leaving the main page.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| Redux Toolkit | Global state management |
| React Redux | Connecting React components to the Redux store |
| Redux Persist | Persisting task data |
| Context API | Theme management |
| Formik | Form state management |
| Yup | Form validation |
| CSS Modules | Component-scoped styling |
| CSS Grid & Flexbox | Layout and component positioning |
| CSS Custom Properties | Light and dark theme styling |
| React Icons | UI icons |
| Nano ID | Unique task identifiers |
| Vite | Development environment and build tool |
| Vercel | Application deployment |

## State Management

The application uses Redux Toolkit to manage tasks and filtering options.

- **Tasks Slice** — handles task creation, editing, deletion, completion, and persistent task data.
- **Filters Slice** — manages search queries, category filters, and priority filters.
- **Memoized Selectors** — efficiently calculate filtered tasks and task statistics using `createSelector`.
- **Context API** — manages the application theme independently of the Redux store.
- **Redux Persist** — preserves task data between browser sessions.
  
## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/OlenaYarotska/task-manager.git
```

### 2. Navigate to the project directory

```bash
cd task-manager
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Build for production

```bash
npm run build
```

## Author

**Olena Yarotska**

Frontend Developer

[GitHub](https://github.com/OlenaYarotska)
