import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";
import { initialState } from "../../helpers/InitialState";


const tasksSlice = createSlice({
    name: 'tasks',
    initialState: {
        items: initialState,
    },
    reducers:{
        addTask : {
            reducer (state, action) {
                state.items.push(action.payload);
            },
              prepare({ title, description, category, priority, dueDate }) {
                return {
                    payload: {
                        id: nanoid(),
                        title,
                        description: description || "",
                        category: category || "Other",
                        priority: priority || "Medium",
                        completed: false,
                        dueDate: dueDate || "",
            },
          };
        },
      },
  
      deleteTask(state, action) {
        state.items = state.items.filter(
          (task) => task.id !== action.payload
        );
      },

      updateTask(state, action) {
        const { id, ...changes } = action.payload;
        const task = state.items.find((task) => task.id === id);
        if (task) {
          Object.assign(task, changes);
        }
      },
  
      toggleTask(state, action) {
        const task = state.items.find(
          (task) => task.id === action.payload
        );
        if (task) {
          task.completed = !task.completed;
        }
      },
  
      clearCompleted(state) {
        state.items = state.items.filter((task) => !task.completed);
      },
    },
  });
  
  export const {
    addTask,
    deleteTask,
    updateTask,
    toggleTask,
    clearCompleted,
  } = tasksSlice.actions;


  export default tasksSlice.reducer;