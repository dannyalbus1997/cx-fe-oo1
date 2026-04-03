import type { PayloadAction } from "@reduxjs/toolkit";
import { removeSessionStorage, setSessionStorage } from "@root/utils";
import { removeAuthToken } from "@root/utils/local-storage";

type LoginAction = PayloadAction<any>;

export const loginSuccess = (state: AuthState, action: LoginAction): any => {
  const { data } = action.payload;
  state.requires2FA = data?.requires2FA??null;
  if(!data?.requires2FA) {
    state.accessToken = data.authToken;
    state.refreshToken = data.refreshToken;
    state.user = data.user;
    state.isAuthenticated = true;
  
    setSessionStorage("accessToken", data.authToken);
    setSessionStorage("refreshToken", data.refreshToken);
  }
 
};

export const authMeSuccess = (state: AuthState, action: LoginAction): void => {
  const { data } = action.payload;
  state.accessToken = data.authToken;
  state.refreshToken = data.refreshToken;
  state.user = data.user;
  state.isAuthenticated = true;

  setSessionStorage("accessToken", data.authToken);
  setSessionStorage("refreshToken", data.refreshToken);
};

export const logoutSuccess = (state: AuthState): void => {
  state.isAuthenticated = false;
  state.accessToken = null;
  state.refreshToken = null;
  state.user = {};
  removeSessionStorage("accessToken");
  removeSessionStorage("refreshToken");
  removeAuthToken("accessToken");
  removeAuthToken("refreshToken");
};
