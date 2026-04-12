import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-24">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">Truth Trace</h1>
        <p className="mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
          Scam reporting and verification. Use the routes below while features are implemented.
        </p>
      </div>
      <ul className="flex flex-col gap-2 text-sm text-zinc-800 dark:text-zinc-200">
        <li>
          <Link className="underline" href="/login">
            /login
          </Link>
        </li>
        <li>
          <Link className="underline" href="/register">
            /register
          </Link>
        </li>
        <li>
          <Link className="underline" href="/search">
            /search
          </Link>
        </li>
        <li>
          <Link className="underline" href="/report">
            /report
          </Link>
        </li>
        <li>
          <Link className="underline" href="/scams/example-id">
            /scams/[scamId]
          </Link>
        </li>
        <li>
          <Link className="underline" href="/admin">
            /admin
          </Link>
        </li>
        <li>
          <Link className="underline" href="/admin/moderation">
            /admin/moderation
          </Link>
        </li>
        <li>
          <Link className="underline" href="/api/health">
            /api/health
          </Link>
        </li>
      </ul>
    </div>
  );
}
