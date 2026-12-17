import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../../ThemeProvider/ThemeProvider";
import css from './ThemeToggle.module.css';

const ThemeToggle = () => {
    const {theme, toggleTheme} = useTheme();

    return(
        <button
            type="button"
            className={css.button}
            onClick={toggleTheme}
        >
            {theme === "light" ? (
                <FiSun className={css.icon}/>
            ):(
                <FiMoon className={css.icon}/>
            )}
        </button>
    )
};

export default ThemeToggle;