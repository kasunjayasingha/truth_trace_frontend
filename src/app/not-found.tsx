import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Page not found</h1>
      <Link href="/" className="text-sm font-medium text-zinc-700 underline dark:text-zinc-300">
        Back home
      </Link>
    </div>
  );
}
