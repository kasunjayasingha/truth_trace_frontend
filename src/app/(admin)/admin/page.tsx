import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Truth Trace",
};

export default function AdminHomePage() {
  return (
    <p className="text-sm text-zinc-600 dark:text-zinc-400">
      Add moderation widgets under <code className="rounded bg-white px-1 dark:bg-zinc-900">features/admin</code> and{" "}
      <code className="rounded bg-white px-1 dark:bg-zinc-900">adminService</code>.
    </p>
  );
}
