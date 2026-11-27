import type { VersionStatus } from "@podrecznik/shared";

const MAP: Record<VersionStatus, { label: string; cls: string }> = {
  archiwalna: { label: "archiwalna", cls: "" },
  obowiazujaca: { label: "obowiązująca", cls: "lime" },
  wdrazana: { label: "wdrażana", cls: "cyan" },
  projekt: { label: "projekt", cls: "sun" },
};

export function VersionStatusPill({ status }: { status: VersionStatus }) {
  const m = MAP[status];
  return (
    <span className={`pill ${m.cls}`}>
      <span className="dot" />
      {m.label}
    </span>
  );
}
