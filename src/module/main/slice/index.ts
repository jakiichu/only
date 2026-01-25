import type {PayloadAction} from '@reduxjs/toolkit'
import {createSlice} from '@reduxjs/toolkit'
import {initialState} from "./const.ts";

export const counterSlice = createSlice({
    name: 'stage',
    initialState,
    reducers: {
        changeStage: (state, action: PayloadAction<number>) => {
            state.stage = action.payload
        },
    },
})

const {changeStage} = counterSlice.actions

export default counterSlice.reducer
export {changeStage}
