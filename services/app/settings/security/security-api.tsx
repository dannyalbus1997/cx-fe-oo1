import { baseAPI } from "@root/services/base-api";
import { SECURITY, AUTH } from "@root/services/tags";
import { authAPI } from "@root/services/auth-api";
import type { RootState } from "@root/store";

export interface Generate2FAResponse {
  data: {
    secret: string;
    otpauthurl: string;
    qrCode: string;
  };
  message: string;
  errors: null | any;
}

export interface Enable2FABody {
  token: string;
}

export interface Disable2FABody {
  token: string;
}

const create2FAOnQueryStarted = () => {
  return async (
    _: any,
    {
      dispatch,
      queryFulfilled,
      getState,
    }: {
      dispatch: any;
      queryFulfilled: Promise<any>;
      getState: () => RootState;
    },
  ) => {
    try {
      await queryFulfilled;
      // Invalidate security tags
      dispatch(baseAPI.util.invalidateTags([SECURITY]));
      
      // Call authMe to refresh user state with updated isTwoFactorEnabled
      const state = getState();
      const { user, refreshToken } = state.auth;
      
      if (user?.id && refreshToken) {
        try {
          await dispatch(
            authAPI.endpoints.authMe.initiate({
              userId: user.id,
              refreshToken,
            }),
          ).unwrap();
        } catch {
          // Silently fail - user state will update on next page refresh
        }
      }
    } catch {
      // Query failed, don't proceed
    }
  };
};

export const securityAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    generate2FA: builder.mutation<Generate2FAResponse, void>({
      query: () => ({
        url: "2fa/generate",
        method: "POST",
      }),
      invalidatesTags: [SECURITY],
    }),
    enable2FA: builder.mutation<{ message: string; errors: null | any }, Enable2FABody>({
      query: (body) => ({
        url: "2fa/enable",
        method: "POST",
        body,
      }),
      invalidatesTags: [SECURITY, AUTH],
      onQueryStarted: create2FAOnQueryStarted(),
    }),
    disable2FA: builder.mutation<{ message: string; errors: null | any }, Disable2FABody>({
      query: (body) => ({
        url: "2fa/disable",
        method: "POST",
        body,
      }),
      invalidatesTags: [SECURITY, AUTH],
      onQueryStarted: create2FAOnQueryStarted(),
    }),
  }),
});

export const {
  useGenerate2FAMutation,
  useEnable2FAMutation,
  useDisable2FAMutation,
} = securityAPI;
