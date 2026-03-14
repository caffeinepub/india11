import { RideStatus } from "../backend.d";

interface StatusBadgeProps {
  status: RideStatus;
  className?: string;
}

const statusConfig: Record<RideStatus, { label: string; className: string }> = {
  [RideStatus.pending]: { label: "Pending", className: "status-pending" },
  [RideStatus.accepted]: { label: "Accepted", className: "status-accepted" },
  [RideStatus.inProgress]: {
    label: "In Progress",
    className: "status-inprogress",
  },
  [RideStatus.completed]: { label: "Completed", className: "status-completed" },
  [RideStatus.cancelled]: { label: "Cancelled", className: "status-cancelled" },
};

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const config = statusConfig[status] ?? {
    label: String(status),
    className: "status-completed",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.className} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80" />
      {config.label}
    </span>
  );
}
