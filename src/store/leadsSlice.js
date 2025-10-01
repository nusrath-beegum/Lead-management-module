import { createSlice } from "@reduxjs/toolkit";

const getInitialLeads = () => {
  const savedLeads = localStorage.getItem("leads");
  return savedLeads ? JSON.parse(savedLeads) : [];
};

const initialState = {
  items: getInitialLeads(),
};

const leadsSlice = createSlice({
  name: "leads",
  initialState,
  reducers: {
    addLead: (state, action) => {
      const newLead = {
        id: Date.now(),
        ...action.payload,
      };

      state.items.push(newLead);

      localStorage.setItem("leads", JSON.stringify(state.items));
    },

    deleteLead: (state, action) => {
      state.items = state.items.filter((lead) => lead.id !== action.payload);

      localStorage.setItem("leads", JSON.stringify(state.items));
    },

    clearLeads: (state) => {
      state.items = [];
      localStorage.removeItem("leads");
    },
  },
});

export const { addLead, deleteLead, clearLeads } = leadsSlice.actions;

export default leadsSlice.reducer;
