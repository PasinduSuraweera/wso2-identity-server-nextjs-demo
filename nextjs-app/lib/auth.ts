import { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  providers: [
    {
      id: "wso2is",
      name: "WSO2IS",
      type: "oauth",
      clientId: process.env.WSO2IS_CLIENT_ID,
      clientSecret: process.env.WSO2IS_CLIENT_SECRET,
      wellKnown: process.env.WSO2IS_ISSUER + "/.well-known/openid-configuration",
      authorization: { params: { scope: "openid profile email groups" } },
      idToken: true,
      checks: ["pkce", "state"],
      profile(profile) {
        console.log("WSO2 IS Profile Response:", profile);
        return {
          id: profile.sub,
          name: profile.given_name,
          email: profile.email,
          // @ts-ignore
          groups: profile.groups || [],
        };
      },
    },
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account) {
        token.accessToken = account.access_token;
        token.idToken = account.id_token;
      }
      if (profile) {
        // @ts-ignore
        token.groups = profile.groups;
      }
      return token;
    },
    async session({ session, token }) {
      // @ts-ignore
      session.accessToken = token.accessToken;
      // @ts-ignore
      session.idToken = token.idToken;
      // @ts-ignore
      session.user.groups = token.groups;
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
  debug: true,
};
