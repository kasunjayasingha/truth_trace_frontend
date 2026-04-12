"use client";

import { useState } from "react";
import { EvidenceUploadField } from "./EvidenceUploadField";
import { useReportScam } from "../hooks/useReportScam";
import type { ReportCategory, ReportScamPayload } from "../types/report.types";

const categories: ReportCategory[] = [
  "phishing",
  "investment",
  "romance",
  "marketplace",
  "other",
];

export function ReportScamForm() {
  const { submit, pending, error, setError } = useReportScam();
  const [category, setCategory] = useState<ReportCategory>("other");
  const [contactType, setContactType] = useState<ReportScamPayload["contactType"]>("url");
  const [contactValue, setContactValue] = useState("");
  const [description, setDescription] = useState("");
  const [evidence, setEvidence] = useState<File | null>(null);
  const [success, setSuccess] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccess(false);
    setError(null);
    const payload: ReportScamPayload = {
      category,
      contactType,
      contactValue,
      description,
      evidence,
    };
    try {
      await submit(payload);
      setSuccess(true);
    } catch {
      /* error state handled in hook */
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-xl flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as ReportCategory)}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Contact type</label>
        <select
          value={contactType}
          onChange={(e) => setContactType(e.target.value as ReportScamPayload["contactType"])}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
        >
          <option value="url">URL</option>
          <option value="email">Email</option>
          <option value="phone">Phone</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Contact value</label>
        <input
          required
          value={contactValue}
          onChange={(e) => setContactValue(e.target.value)}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
          placeholder="https://, email, or phone"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Description</label>
        <textarea
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
        />
      </div>
      <EvidenceUploadField value={evidence} onChange={setEvidence} />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {success ? <p className="text-sm text-emerald-600">Report submitted.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900"
      >
        {pending ? "Submitting…" : "Submit report"}
      </button>
    </form>
  );
}
