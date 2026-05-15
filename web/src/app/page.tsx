import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";

import { authOptions } from "@/lib/auth";

export default async function Home() {
  const session = await getServerSession(authOptions);
  if (session?.user?.id) redirect("/dashboard");

  return (
    <main className="min-h-dvh bg-gray-50 text-gray-900">
      <div className="mx-auto flex min-h-dvh max-w-5xl flex-col items-center justify-center gap-8 px-6 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight">
            Personal Finance Tracker
          </h1>
          <p className="mt-2 text-base text-gray-600">
            Track income, expenses, categories, budgets, and analytics.
          </p>
        </div>

        <div className="flex w-full max-w-sm flex-col gap-3">
          <Link
            className="w-full rounded-lg bg-gray-900 px-4 py-2 text-center text-sm font-medium text-white"
            href="/login"
          >
            Sign in
          </Link>
          <Link
            className="w-full rounded-lg border bg-white px-4 py-2 text-center text-sm font-medium hover:bg-gray-50"
            href="/register"
          >
            Create account
          </Link>
        </div>
      </div>
    </main>
  );
}
