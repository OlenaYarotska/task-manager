import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
    name: "filters",
    initialState: {
        search: "",
        category: "All",
        priority: "All",
    },
    reducers: {
        setSearch(state, action) {
            state.search = action.payload;
        },
        setCategory(state, action) {
            state.category = action.payload;
        },
        setPriority(state, action) {
            state.priority = action.payload;
        },
    }
});

export const { setSearch, setCategory, setPriority } = filtersSlice.actions;

export default filtersSlice.reducer;