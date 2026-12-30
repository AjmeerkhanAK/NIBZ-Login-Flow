import { createSlice } from "@reduxjs/toolkit";

const messageSlice = createSlice({
  name: "message",

  initialState: {
    messages: [],
    loading: false
  },

  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload;
    },

    addMessage: (state, action) => {
      const exists = state.messages.some(
        (message) => message._id === action.payload._id
      );

      if (!exists) {
        state.messages.push(action.payload);
      }
    }
  }
});

export const {
  setMessages,
  addMessage
} = messageSlice.actions;

export default messageSlice.reducer;