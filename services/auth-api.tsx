import { baseAPI } from "./base-api";
import { AUTH } from "./tags";
import type { InviteDetailsResponse } from "@root/sections/auth/signup/use-signup";

export const authAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    logout: builder.mutation({
      query: () => ({
        url: "auth/logout",
        method: "POST",
      }),
      invalidatesTags: [AUTH],
    }),
    login: builder.mutation({
      query: (credentials: LoginCredentials) => ({
        url: "auth/signin",
        method: "POST",
        body: credentials,
      }),
    }),
    changePassword: builder.mutation({
      query: (body: ChangePasswordCredentials) => ({
        url: "auth/change-password",
        method: "PATCH",
        body,
      }),
    }),
    authMe: builder.mutation({
      query: (body) => ({
        url: "auth/refresh-token",
        method: "post",
        body,
      }),
      
    }),
    signUp: builder.mutation({
      query: (body: SignUpPayload) => ({
        url: "auth/signup",
        method: "POST",
        body,
      }),
    }),
    forgotPassword: builder.mutation({
      query: (body) => ({
        url: "auth/forgot-password",
        method: "POST",
        body,
      }),
    }),
    setNewPassword: builder.mutation({
      query: (body) => ({
        url: "auth/set-new-password",
        method: "POST",
        body,
      }),
    }),
    resetPassword: builder.mutation({
      query: (body) => ({
        url: "auth/reset-password",
        method: "POST",
        body,
      }),
    }),
    verifyEmail: builder.mutation({
      query: (body) => ({
        url: "auth/verify-email",
        method: "POST",
        body,
      }),
    }),
    resetCode: builder.mutation({
      query: (body) => ({
        url: "auth/resend-verification",
        method: "POST",
        body,
      }),
    }),
    emailExists: builder.mutation({
      query: (body) => ({
        url: "auth/check-email-exists",
        method: "POST",
        body,
      }),
    }),
    signInWith2fa:builder.mutation({
      query: (body) => ({
        url: "auth/signin-with-2fa",
        method: "POST",
        body,
      }),
    }),
    getInviteDetails: builder.query<InviteDetailsResponse, string>({
      query: (inviteToken) => ({
        url: `auth/invite-details?inviteToken=${inviteToken}`,
        method: "GET",
      }),
    }),
  
  }),
});

export const {
  useAuthMeMutation,
  useLoginMutation,
  useSignUpMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useChangePasswordMutation,
  useSetNewPasswordMutation,
  useResetPasswordMutation,
  useVerifyEmailMutation,
  useResetCodeMutation,
  useEmailExistsMutation,
  useSignInWith2faMutation,
  useGetInviteDetailsQuery,
} = authAPI;
