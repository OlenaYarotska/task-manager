import { useState } from "react";
import { useSelector } from "react-redux";
import { selectFilteredTasks } from "../../redux/filters/selectors";
import Pagination from "../Pagination/Pagination";
import TaskItem from "../TaskItem/TaskItem";
import css from './TaskList.module.css'

const TaskList = () => {
    const tasks = useSelector(selectFilteredTasks);
    const PER_PAGE = 4;
    const [currentPage, setCurrentPage] = useState(1);
    const totalTasks = tasks.length;
    const totalPages = Math.ceil(totalTasks / PER_PAGE);
    const page = Math.min(currentPage, Math.max(1, totalPages));
    const startIndex = (page - 1) * PER_PAGE;
    const endIndex = startIndex + PER_PAGE;
    const visibleTasks = tasks.slice(startIndex, endIndex);

    return(
        tasks.length > 0 ? (
            <>
                <ul className={css.list}>
                    {visibleTasks.map((task) => (
                        <TaskItem key={task.id} task={task}/> 
                    ))}
                </ul>
                <Pagination 
                    currentPage={page}
                    totalPages={totalPages}
                    totalTasks={totalTasks}
                    startIndex={startIndex}
                    endIndex={endIndex}
                    onChange={setCurrentPage}
                />
            </>
        ) : (
            <p className={css.errorText}>No tasks found</p>
        )
    )
};

export default TaskList;