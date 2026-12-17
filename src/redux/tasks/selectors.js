import { createSelector } from "@reduxjs/toolkit";

export const selectTasks = (state) => state.tasks.items;
export const selectCompletedTasks = createSelector(
    [selectTasks],
    (tasks) => tasks.filter((task) => task.completed)
);
export const selectActiveTasks = createSelector(
    [selectTasks],
    (tasks) => tasks.filter((task) => !task.completed)
);
