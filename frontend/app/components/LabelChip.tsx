'use client';

export default function LabelChip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-2.5 py-0.5 text-[11px] text-[rgb(var(--muted))]">
      {label}
    </span>
  );
}
