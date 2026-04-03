import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    user: {
      /** The user's postal address. */
      userId: string;
      firstName: string;
      lastName: string;
      symbol: string;
      email: string;
      cognitoId: string;
      role: string;
      avatar?: string;
      address: string;
    } & DefaultSession["user"];
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: Date;
    permissions?: string[];
  }

  interface User {
    userId: string;
    firstName: string;
    lastName: string;
    symbol: string;
    email: string;
    role: string;
    avatar: string;
    accessToken: string;
    refreshToken: string;
    expiresAt: Date;
  }
}

// declare module 'next-auth/jwt' {
//   /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
//   interface JWT {
//     /** OpenID ID Token */
//     idToken?: string;
//   }
// }
