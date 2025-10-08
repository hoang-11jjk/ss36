import { configureStore } from "@reduxjs/toolkit";
import taskManagement from "./reducers/TaskReducer";

const store = configureStore({
  reducer: {
    tasks: taskManagement,
  },
});
export default store;
export type AppDispatch = typeof store.dispatch;
export type rootStateType = ReturnType<typeof store.getState>;
