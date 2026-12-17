import { useDispatch, useSelector } from "react-redux";
import { setSearch, setCategory, setPriority } from '../../redux/filters/filtersSlice';
import { selectSearch, selectCategory, selectPriority } from '../../redux/filters/selectors';
import { clearCompleted } from "../../redux/tasks/tasksSlice";
import css from './TaskFilters.module.css';

const TaskFilters = () => {
    const dispatch = useDispatch();
    const search = useSelector(selectSearch);
    const category = useSelector(selectCategory);
    const priority = useSelector(selectPriority);

    return(
        <div className={css.blockWrapper}>
            <div className={css.searchWrapper}>
                <input
                    type="text"
                    name="search"
                    placeholder="Search tasks..."
                    className={css.input}
                    value={search}
                    onChange={(e) => dispatch(setSearch(e.target.value))}
                />   
            </div>
            <div className={css.filtersWrapper}>
                <h2 className={css.filtersHeading}>Filter by:</h2>
                <label>
                    <select 
                        value={category}
                        onChange={(e) => dispatch(setCategory(e.target.value))}
                        className={css.select}
                    >
                        <option value="All">All categories</option>
                        <option value="Study">Study</option>
                        <option value="Personal">Personal</option>
                        <option value="Work">Work</option>
                        <option value="Other">Other</option>
                    </select>
                </label>
                <label>
                    <select 
                        value={priority}
                        onChange={(e) => dispatch(setPriority(e.target.value))}
                        className={css.select}
                    >
                        <option value="All">All priorities</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </label>
            </div>
            <div className={css.buttonWrapper}>
                <button 
                    type="button" 
                    onClick={() => dispatch(clearCompleted())}
                    className={css.button}
                >
                    Clear completed
                </button>
            </div>
        </div>
    )
};

export default TaskFilters;