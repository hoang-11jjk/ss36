import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export interface Task {
    id: number;
    name: string;
    completed: boolean;
    priority: 'low' | 'medium' | 'high';
}

type initialStateTask = {
    status: 'idle' | 'pending' | 'succeeded' | 'failed',
    data: Task[],
    error: string | null
};

const initialState:initialStateTask = {
    status: 'idle',
    data: [],
    error: null
}

const getAllTasks = createAsyncThunk('task/getAllTasks', async()=> {
    const response = await axios.get('http://localhost:8000/tasks');
    return response.data;
});

const taskManagement = createSlice({
    name: 'tasks',
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        builder.addCase(getAllTasks.pending, (state) =>{
            // ban dau tien khi goi api thi trang thai se la loading
            state.status = 'pending';
        })
        .addCase(getAllTasks.fulfilled, (state, action) => {
            // trang thai khi goi api thanh cong
            state.status = 'succeeded';
            // cap nhat lai data cho state
            state.data = action.payload;
        })
        .addCase(getAllTasks.rejected, (state, action) => {
            state.status = 'failed';
            state.error = action.error.message || 'Co loi xay ra';
        })
    }
})

export default taskManagement.reducer;