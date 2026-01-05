import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  refreshToken: null,
  tokenExpiration: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.email;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.refreshToken = action.payload.refreshToken;
      state.tokenExpiration = Date.now() + 120;
      
      localStorage.setItem("accesstoken1", state.token);
      localStorage.setItem("refreshtoken", state.refreshToken);
      localStorage.setItem("tokenisexpir", state.tokenExpiration);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.refreshToken = null;
      localStorage.removeItem("accesstoken1");
      localStorage.removeItem("refreshtoken");
      localStorage.removeItem("tokenisexpir");
    },
    checkTokenExpiry: (state) => {
      if (state.tokenExpiration && Date.now() < state.tokenExpiration) {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.refreshToken = null;
        localStorage.removeItem("accesstoken1");
        localStorage.removeItem("refreshtoken");
        localStorage.removeItem("tokenisexpir");
      }
    },
    checkLocalExpiry: (state) => {
      const accesstoken = localStorage.getItem("accesstoken1");
      const refreshToken = localStorage.getItem("refreshtoken");
      if (accesstoken && refreshToken) {
        const tokenExpiration = localStorage.getItem("tokenisexpir");
        if (tokenExpiration && Date.now() < tokenExpiration) {
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
          state.refreshToken = null;
          localStorage.removeItem("accesstoken1");
          localStorage.removeItem("refreshtoken");
          localStorage.removeItem("tokenisexpir");
        }
      }
    },
  },
});

export const { login, logout, checkTokenExpiry, checkLocalExpiry } =
  authSlice.actions;
export default authSlice.reducer;
