import { ImCheckmark } from "react-icons/im";
import TaskFilters from './components/TaskFilters/TaskFilters';
import TaskForm from './components/TaskForm/TaskForm';
import TaskList from './components/TaskList/TaskList';
import TaskStats from './components/TaskStats/TaskStats';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import css from './App.module.css';

export default function App() {
  return (
      <div className={css.app}>
        <header className={css.header}>
            <div className={css.headingWrapper}>
                <ImCheckmark className={css.icon}/>
                <h1 className={css.heading}>Task Manager</h1>
            </div>
            <ThemeToggle />
        </header>
          <TaskStats />
          <div className={css.mainContent}>
              <TaskForm />
              <div className={css.tasksContainer}>
                  <TaskFilters />
                  <TaskList />
              </div>
          </div>
      </div>
  );
};
