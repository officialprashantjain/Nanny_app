import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedPlans: [], // Array of strings: ['Free', 'Pro', 'Premium']
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    togglePlan: (state, action) => {
      const plan = action.payload;
      if (plan === "Free") {
        state.selectedPlans = ["Free"]; // Free is special or can be mixed? 
        // User says: "if i choose pro i have access of free as well"
        // So choosing Free alone is one thing.
      }
      if (state.selectedPlans.includes(plan)) {
        state.selectedPlans = state.selectedPlans.filter(p => p !== plan);
      } else {
        state.selectedPlans.push(plan);
      }
    },
    setSelectedPlans: (state, action) => {
      state.selectedPlans = action.payload;
    },
    clearUser: (state) => {
      state.selectedPlans = [];
    },
  },
});

export const { togglePlan, setSelectedPlans, clearUser } = userSlice.actions;
export default userSlice.reducer;
