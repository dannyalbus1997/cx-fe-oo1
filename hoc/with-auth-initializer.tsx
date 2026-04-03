import type { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";

import { SplashScreen } from "@root/components";
import { useAuthMeMutation } from "@services/auth-api";
import { useDispatch, useSelector } from "@root/store";
import { authActions } from "@root/slices/auth/reducer";
import { Loader } from "@root/components";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthInitializer(props: AuthProviderProps): JSX.Element {
  const [isInitialized, setIsInitialized] = useState(false);

  const {
    auth: { refreshToken, accessToken, user, requires2FA },
  }: any = useSelector(
    (state: { auth: any; loginAs: { loginAs?: string } }) => state,
  );

  const userId = user?.id;
  const [mutation, { isLoading }] = useAuthMeMutation();
  const { children } = props;
  const dispatch = useDispatch();

  const initialize = useCallback(async (): Promise<void> => {
    if (!requires2FA) {
      if (accessToken && refreshToken) {
        try {
          await mutation({ userId, refreshToken }).unwrap();
        } catch {
          dispatch(authActions.logout());
        }
      } else {
        dispatch(authActions.logout());
      }
    }
    setIsInitialized(true);
  }, [accessToken, refreshToken, userId, mutation, dispatch, requires2FA]);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  if (isLoading || !isInitialized) {
    return (
      <SplashScreen>
        <Loader />
      </SplashScreen>
    );
  }

  return <>{children}</>;
}
