import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search | Truth Trace",
};

export default function SearchPage() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Search scams</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Wire <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">features/search</code> and{" "}
        <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">searchService</code> here.
      </p>
    </div>
  );
}
