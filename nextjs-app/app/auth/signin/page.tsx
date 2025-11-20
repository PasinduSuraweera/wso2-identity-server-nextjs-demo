"use client";

import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

export default function SignIn() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  return (
    <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center p-24 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-black">
      <div className="z-10 max-w-md w-full items-center justify-between font-mono text-sm flex flex-col text-center">
        <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 w-full">
          <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
            Sign In
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Access your account using WSO2 Identity Server
          </p>

          <button
            onClick={() => signIn("wso2is", { callbackUrl })}
            className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-md"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
              ></path>
            </svg>
            Sign in with WSO2 IS
          </button>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-500">
              Secure, standard-based authentication powered by WSO2 Identity Server 7.2.0
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
