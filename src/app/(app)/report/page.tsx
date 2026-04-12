import type { Metadata } from "next";
import { ReportScamForm } from "@/features/report";

export const metadata: Metadata = {
  title: "Report | Truth Trace",
};

export default function ReportPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Report a scam</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Submit details and optional evidence. Connects to{" "}
          <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">reportsService</code>.
        </p>
      </div>
      <ReportScamForm />
    </div>
  );
}
