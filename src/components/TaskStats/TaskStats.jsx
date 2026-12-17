import { useSelector } from "react-redux";
import { GrNotes } from "react-icons/gr";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { VscSessionInProgressCompact } from "react-icons/vsc";
import { selectActiveTasks, selectCompletedTasks, selectTasks } from "../../redux/tasks/selectors";
import css from './TaskStats.module.css'

const TaskStats = () => {
const allTasks = useSelector(selectTasks);
const completedTasks = useSelector(selectCompletedTasks);
const activeTasks = useSelector(selectActiveTasks);

const totalCount = allTasks.length;
const completedCount = completedTasks.length;
const activeCount = activeTasks.length;
const completionRate = totalCount > 0
    ? Math.round((completedCount / totalCount) * 100) : 0;

return(
    <div className={css.statsBlock}>
        <div className={css.statWrapper}>
            <GrNotes  className={css.icon}/>
            <div className={css.textWrapper}>
                <p className={css.statsName}>Total tasks:</p>
                <p className={css.statsQuantity}>{totalCount}</p>
            </div>
        </div>
        <div className={css.statWrapper}>
            <IoIosCheckmarkCircle className={css.icon}/>
            <div className={css.textWrapper}>
                <p className={css.statsName}>Active tasks:</p>
                <p className={css.statsQuantity}>{activeCount}</p>
            </div>
        </div>
        <div className={css.statWrapper}> 
            <IoIosCheckmarkCircle className={css.icon}/>
            <div className={css.textWrapper}>
                <p className={css.statsName}>Completed stats:</p>
                <p className={css.statsQuantity}>{completedCount}</p>
            </div>
        </div>
        <div className={css.statWrapper}>
            <VscSessionInProgressCompact className={css.icon}/>
            <div className={css.textWrapper}>
                <p className={css.statsName}>Completion rate:</p>
                <p className={css.statsQuantity}>{completionRate}%</p>
            </div>
        </div>
    </div>
)
};

export default TaskStats;