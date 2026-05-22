import { createSlice } from '@reduxjs/toolkit';

export const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    tasks: []
  },
  reducers: {
    addTask: (state, action) => {
      // Redux Toolkit uses Immer, so direct mutation is safe & converted to immutable updates
      state.tasks.push(action.payload);
    }
  }
});

export const { addTask } = taskSlice.actions;
export default taskSlice.reducer;