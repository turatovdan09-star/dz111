import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
        name: "count",
    initialState: {
        count: 67
    },
    reducers: {
        increment: (state) => {
            state.count += 1;
        },
        decrement: (state) => {
            state.count -= 1;
        }
    }
})
    
export const {increment, decrement} = counterSlice.actions

export const counterReducer = counterSlice.reducer
