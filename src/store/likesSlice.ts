import { createSlice } from "@reduxjs/toolkit";

interface Props {
    counter: number;
}

const initialState : Props = {
    counter: 0
}

const likesSlice = createSlice({
    name: "likes",
    initialState,
    reducers: {
        increment: (state) => {
            state.counter++;
        },
        decrement: (state) => {
            state.counter--;
        }
    }
})

export const { increment, decrement } = likesSlice.actions;
export default likesSlice.reducer;