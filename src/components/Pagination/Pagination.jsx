import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import css from "./Pagination.module.css";

const Pagination = ({
  currentPage, totalPages, totalTasks, startIndex, endIndex, onChange, }) => {
  
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const firstTask = totalTasks === 0 ? 0 : startIndex + 1;
  const lastTask = Math.min(endIndex, totalTasks);

  return (
    <div className={css.paginationBlock}>
      <p className={css.text}>
        Showing {firstTask}-{lastTask} of {totalTasks}
      </p>
      {totalPages > 1 && (
        <div className={css.buttons}>
          <button
            type="button"
            className={css.pageBtn}
            disabled={currentPage === 1}
            onClick={() => onChange(currentPage - 1)}
          >
            <IoChevronBack />
          </button>
          {pages.map((page) => (
            <button
              key={page}
              type="button"
              className={`${css.pageBtn} ${
                currentPage === page ? css.active : ""
              }`}
              onClick={() => onChange(page)}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            className={css.pageBtn}
            disabled={currentPage === totalPages}
            onClick={() => onChange(currentPage + 1)}
          >
            <IoChevronForward />
          </button>
        </div>
      )}
    </div>
  );
};

export default Pagination;
