import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center p-24 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-black">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex flex-col text-center">
        <h1 className="text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-600">
          WSO2 Identity Server
        </h1>
        <h2 className="text-4xl font-bold mb-8 text-gray-800 dark:text-white">
          + Next.js Demo
        </h2>
        <p className="text-xl mb-12 text-gray-600 dark:text-gray-300 max-w-2xl">
          Secure your Next.js applications with enterprise-grade identity and access management using WSO2 Identity Server 7.2.0.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl mt-8">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-4 text-orange-500">OIDC Auth</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Standard OpenID Connect authentication flow with PKCE for maximum security.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-4 text-orange-500">RBAC</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Role-Based Access Control to manage user permissions and protected routes.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-4 text-orange-500">User Profile</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Access user attributes and group information directly in your application.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <Link
            href="/dashboard"
            className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg"
          >
            Go to Dashboard &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
