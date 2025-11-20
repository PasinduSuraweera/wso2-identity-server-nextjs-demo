import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/api/auth/signin");
  }

  // @ts-ignore
  const userGroups = session?.user?.groups || [];
  const isAdmin = userGroups.includes("admin");

  return (
    <main className="flex min-h-[calc(100vh-64px)] flex-col items-center p-12 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-black">
      <div className="w-full max-w-5xl font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white text-center">
          User Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="md:col-span-1 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 h-fit">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-md">
                {session?.user?.name?.charAt(0) || "U"}
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {session?.user?.name}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                {session?.user?.email}
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {userGroups.map((group: string) => (
                  <span
                    key={group}
                    className="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full dark:bg-orange-900/30 dark:text-orange-300 border border-orange-200 dark:border-orange-800"
                  >
                    {group}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="md:col-span-2 space-y-6">
            {/* RBAC Section */}
            {isAdmin ? (
              <div className="bg-white dark:bg-gray-800 border-l-4 border-green-500 rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                    <svg
                      className="w-6 h-6 text-green-600 dark:text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Admin Access Granted
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      You have full administrative privileges on this platform.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 border-l-4 border-blue-500 rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                    <svg
                      className="w-6 h-6 text-blue-600 dark:text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Standard User Access
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      You have standard access to the platform.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Session Data Debugger */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Session Debug Data
                </h3>
              </div>
              <div className="p-6 overflow-x-auto">
                <pre className="text-xs text-gray-600 dark:text-gray-300 font-mono">
                  {JSON.stringify(session, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
