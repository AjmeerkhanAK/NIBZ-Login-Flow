import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
  name: "chat",

  initialState: {
    chats: [],
    selectedChat: null,
    loading: false
  },

  reducers: {
    setChats: (state, action) => {
      state.chats = action.payload;
    },

    setSelectedChat: (state, action) => {
      state.selectedChat = action.payload;
    },

    addChat: (state, action) => {
      state.chats.unshift(action.payload);
    }
  }
});

export const {
  setChats,
  setSelectedChat,
  addChat
} = chatSlice.actions;

export default chatSlice.reducer;