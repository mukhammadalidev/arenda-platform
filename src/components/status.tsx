import type { BookingStatus } from "@/lib/types";

/* A booking really is a sequence, so it is drawn as one. */
export const FLOW: { id: BookingStatus; label: string; note: string }[] = [
  { id: "requested", label: "Requested", note: "The owner has the request" },
  { id: "approved", label: "Approved", note: "Dates are held for you" },
  { id: "paid", label: "Paid", note: "Deposit taken, keys arranged" },
  { id: "completed", label: "Completed", note: "Stay finished, deposit back" },
];

const TONE: Record<BookingStatus, string> = {
  requested: "bg-sand-deep text-ink-soft",
  approved: "bg-turquoise-soft text-ink",
  paid: "bg-turquoise text-white",
  completed: "bg-ink text-paper",
  rejected: "bg-clay-soft text-clay",
  cancelled: "bg-sand-deep text-muted",
};

const LABEL: Record<BookingStatus, string> = {
  requested: "Requested",
  approved: "Approved",
  paid: "Paid",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={`inline-block px-2.5 py-1 text-2xs font-semibold tracking-wide ${TONE[status]}`}
    >
      {LABEL[status]}
    </span>
  );
}

export function StatusFlow({ status }: { status: BookingStatus }) {
  const ended = status === "rejected" || status === "cancelled";
  const index = FLOW.findIndex((s) => s.id === status);

  if (ended) {
    return (
      <p className="text-sm text-clay">
        {status === "rejected"
          ? "The owner turned this request down. Nothing was charged."
          : "You cancelled this booking. Nothing was charged."}
      </p>
    );
  }

  return (
    <ol className="flex flex-wrap gap-y-3">
      {FLOW.map((step, i) => {
        const done = i <= index;
        return (
          <li key={step.id} className="flex min-w-36 flex-1 items-start gap-3">
            <span
              aria-hidden="true"
              className={`mt-1 h-2.5 w-2.5 shrink-0 ${
                done ? "bg-turquoise" : "bg-line-strong"
              }`}
            />
            <span>
              <span
                className={`block text-sm font-medium ${
                  done ? "text-ink" : "text-muted"
                }`}
              >
                {step.label}
              </span>
              <span className="block text-xs text-muted">{step.note}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
