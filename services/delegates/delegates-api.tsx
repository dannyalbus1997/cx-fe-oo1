import { baseAPI } from "@root/services/base-api";
import { DELEGATES, ONBOARDING } from "@root/services/tags";

export interface SendInvitationPayload {
  firstName: string;
  lastName: string;
  email: string;
}

export const delegatesAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    sendInvitation: builder.mutation({
      query: (body: SendInvitationPayload) => ({
        url: "delegates",
        method: "POST",
        body,
      }),
      invalidatesTags: [DELEGATES, ONBOARDING],
    }),
  }),
});

export const { useSendInvitationMutation } = delegatesAPI;
