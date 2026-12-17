import { createSelector } from "@reduxjs/toolkit";
import { selectTasks } from "../tasks/selectors";

export const selectSearch = state => state.filters.search;
export const selectCategory = state => state.filters.category;
export const selectPriority = state => state.filters.priority;

export const selectFilteredTasks = createSelector(
    [selectTasks, selectSearch, selectCategory, selectPriority],
    (tasks, search, category, priority) => {
        return tasks.filter((task) => {
            const matchesSearch = task.title.toLowerCase().includes(search.trim().toLowerCase()) ||
            (task.description ??  "")
            .toLowerCase()
            .includes(search.trim().toLowerCase());

            const matchesCategory =
            category === "All" || task.category === category;

            const matchesPriority = 
            priority === "All" || task.priority === priority;
            return (
                matchesSearch && matchesCategory && matchesPriority
            );
        });
    }
);

