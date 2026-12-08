import type { LabelRef } from "../types";

export function LabelPill({ label }: { label: LabelRef }) {
  return (
    <span
      class="label-pill"
      style={{ "--label": label.color }}
    >
      {label.name}
    </span>
  );
}
