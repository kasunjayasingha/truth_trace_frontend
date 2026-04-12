import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Register | Truth Trace",
};

export default function RegisterPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Create account</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Join Truth Trace.</p>
      </div>
      <p className="text-sm text-zinc-500">
        Registration form will live in <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">features/auth</code>.
      </p>
      <Link href="/login" className="text-sm font-medium text-zinc-900 underline dark:text-zinc-100">
        Already have an account?
      </Link>
    </div>
  );
}
