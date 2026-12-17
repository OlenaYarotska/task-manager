import { useState } from "react";
import { useDispatch } from "react-redux";
import { LuCalendarDays } from "react-icons/lu";
import { deleteTask, toggleTask } from "../../redux/tasks/tasksSlice";
import { formatDate } from '../../helpers/FormatDate';
import  Modal from "../Modal/Modal";
import  TaskForm  from '../TaskForm/TaskForm';
import css from './TaskItem.module.css';


const TaskItem = ({task}) => {
    const dispatch = useDispatch();
    const [modal, setModal] = useState(false);
    const handleDeleteTask = (id) => dispatch(deleteTask(id));
    const openModal = () => setModal(true);
    const closeModal = () => setModal(false);

    return(
        <li className={`${css.item} ${task.completed ? css.completed : ""}`}>
            <div className={css.checkboxBlock}>
                <label>
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => dispatch(toggleTask(task.id))}
                    className={css.checkbox}
                    aria-label={`Mark ${task.title} as completed`}
                />
                </label>
            </div>
            <div className={css.characteristicsBlock}>
                <div className={css.textBlock}>
                    <p className={css.title}>{task.title}</p>
                    <p className={css.description}>{task.description}</p>
                </div>
                <div className={css.charsBlock}>
                    <p className={`${css.category} ${css[task.category.toLowerCase()]}`}>
                        {task.category}
                    </p>
                    <p className={`${css.priority} ${css[task.priority.toLowerCase()]}`}>
                        {task.priority}
                    </p>
                </div>
                <div className={css.dateBlock}>
                    <LuCalendarDays className={css.dateIcon} />
                    <p className={css.dateText}>
                        {formatDate(task.dueDate)}
                    </p>
                </div>
                <div className={css.buttonsBlock}>
                    <button type="button" onClick={openModal} className={css.editBtn}>
                        Edit
                    </button>
                    <button type="button" onClick={() => handleDeleteTask(task.id)} className={css.deleteBtn}>
                        Delete
                    </button>
                </div>
            </div>

        {modal && (
            <Modal
                isOpen={modal}
                onClose={closeModal}
            >
             <div className={css.modalBlock}>
                <h2 className={css.modalHeader}>Edit Task</h2>
                <TaskForm task={task} onClose={closeModal}/>
            </div>
            </Modal>
        )}
    </li>
  );
};


export default TaskItem;