"use client";

type EvidenceUploadFieldProps = {
  value: File | null;
  onChange: (file: File | null) => void;
};

export function EvidenceUploadField({ value, onChange }: EvidenceUploadFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
        Evidence (optional)
      </label>
      <input
        type="file"
        accept="image/*"
        className="text-sm text-zinc-600 file:mr-4 file:rounded-md file:border-0 file:bg-zinc-900 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-zinc-800 dark:text-zinc-300"
        onChange={(e) => {
          const file = e.target.files?.[0] ?? null;
          onChange(file);
        }}
      />
      {value ? (
        <p className="text-xs text-zinc-500">Selected: {value.name}</p>
      ) : null}
    </div>
  );
}
