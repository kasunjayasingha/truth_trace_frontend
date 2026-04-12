import type { Metadata } from "next";

type Props = { params: Promise<{ scamId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { scamId } = await params;
  return {
    title: `Scam ${scamId} | Truth Trace`,
  };
}

export default async function ScamDetailPage({ params }: Props) {
  const { scamId } = await params;
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Scam details</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">ID: {scamId}</p>
      <p className="text-sm text-zinc-500">
        Compose UI from <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">features/scam-detail</code>,{" "}
        <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">comments</code>, and{" "}
        <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">votes</code>.
      </p>
    </div>
  );
}
