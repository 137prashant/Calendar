import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentView: "month",
  selectDate: new Date(),
  showeventmodel: false,
  editingevent: null,
  toast: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setCurrentViwe: (state, action) => {
      state.currentView = action.payload;
    },
    setSelecteddate: (state, action) => {
      state.selectDate = action.payload;
    },
    setShoweventmodel: (state, action) => {
      state.showeventmodel = action.payload;
    },
    setEditingEvent: (state, action) => {
      state.editingevent = action.payload;
    },
  },
});

export const {} = uiSlice.actions;
export default uiSlice.reducer;
