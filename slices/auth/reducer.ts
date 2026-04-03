import { createSlice } from "@reduxjs/toolkit";
import { removeSessionStorage } from "@root/utils";
import { removeAuthToken } from "@root/utils/local-storage";
import { authAPI } from "@services/auth-api";
import { authMeSuccess, loginSuccess, logoutSuccess } from "./extra-reducers";

const initialState: AuthState = {
  isAuthenticated: false,
  accessToken: null,
  refreshToken: null,
  requires2FA: null,
  user: {},
};

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state: AuthState) => {
      state.isAuthenticated = initialState.isAuthenticated;
      state.user = initialState.user;
      state.accessToken = initialState.accessToken;
      state.refreshToken = initialState.refreshToken;
      state.requires2FA = initialState.requires2FA;
      removeSessionStorage("accessToken");
      removeSessionStorage("refreshToken");
      removeSessionStorage("requires2FA");
      removeAuthToken("accessToken");
      removeAuthToken("refreshToken");
      removeAuthToken("requires2FA");
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(authAPI.endpoints.login.matchFulfilled, loginSuccess);
    builder.addMatcher(authAPI.endpoints.signInWith2fa.matchFulfilled, loginSuccess);
    builder.addMatcher(authAPI.endpoints.authMe.matchFulfilled, authMeSuccess);
    builder.addMatcher(authAPI.endpoints.logout.matchFulfilled, logoutSuccess);
    builder.addMatcher(authAPI.endpoints.logout.matchRejected, logoutSuccess);
  },
});

export const authActions = slice.actions;
export const authReducer = slice.reducer;
