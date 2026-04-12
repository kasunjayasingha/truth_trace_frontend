import Link from "next/link";

export default function AppShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3">
          <Link href="/" className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Truth Trace
          </Link>
          <nav className="flex flex-1 gap-4 text-sm text-zinc-600 dark:text-zinc-400">
            <Link href="/search" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Search
            </Link>
            <Link href="/report" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Report
            </Link>
          </nav>
          <Link
            href="/admin"
            className="text-xs font-medium uppercase tracking-wide text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            Admin
          </Link>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8">{children}</main>
    </div>
  );
}
