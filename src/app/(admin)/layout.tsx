export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-zinc-100 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
        <header>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Admin</p>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Dashboard shell</h1>
        </header>
        {children}
      </div>
    </div>
  );
}
