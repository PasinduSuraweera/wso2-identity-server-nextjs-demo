"use client";
import { signIn, signOut, useSession } from "next-auth/react";

export default function LoginButton() {
  const { data: session } = useSession();

  const handleSignOut = async () => {
    // Capture token BEFORE clearing session
    // @ts-ignore
    const idToken = session?.idToken;

    // 1. Sign out locally
    await signOut({ redirect: false });

    // 2. Redirect to WSO2 IS logout
    if (idToken) {
      window.location.href = `https://localhost:9443/oidc/logout?id_token_hint=${idToken}&post_logout_redirect_uri=http://localhost:3000`;
    } else {
      window.location.href = "/";
    }
  };

  if (session) {
    return (
      <div className="flex gap-4 items-center">
        <span>Signed in as {session.user?.email}</span>
        <button 
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          onClick={handleSignOut}
        >
          Sign out
        </button>
      </div>
    );
  }
  return (
    <div className="flex gap-4 items-center">
      <span>Not signed in</span>
      <button 
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={() => signIn("wso2is")}
      >
        Sign in
      </button>
    </div>
  );
}
