import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { sessionKeys,  type User } from "../constants";

interface LoginState {
  isLoggedin: boolean;
  user: User | null;
}

const initialState: LoginState = {
  isLoggedin: false,
  user: null,
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.isLoggedin = true;
      state.user = action.payload;
      sessionStorage.setItem(
        sessionKeys.USERTOKEN,
        JSON.stringify(action.payload)
      );
    },
    
    logout: (state) => {
      state.isLoggedin = false;
      state.user = null;

      sessionStorage.removeItem(sessionKeys.USERTOKEN);
    },

    setUserFromSession: (state) => {
      const user = sessionStorage.getItem(sessionKeys.USERTOKEN);

      if (user) {
        state.isLoggedin = true;
        state.user = JSON.parse(user);
      }
    },
  },
});

export const { login, logout,  setUserFromSession} = loginSlice.actions;
export default loginSlice.reducer;
