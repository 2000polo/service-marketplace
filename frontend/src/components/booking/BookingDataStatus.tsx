import type { Booking } from "@/api/bookingApi";

interface BookingDataStatusProps {
    status: Booking["status"] | "expired";
}

const statusStyles: Record<
    BookingDataStatusProps["status"],
    { label: string; className: string; dot: string }
> = {
    pending: {
        label: "Pending",
        className: "bg-amber-500/10 text-amber-500 border-amber-500/20",
        dot: "bg-amber-500",
    },
    accepted: {
        label: "Accepted",
        className: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        dot: "bg-blue-400",
    },
    in_progress: {
        label: "In Progress",
        className: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        dot: "bg-purple-400",
    },
    completed: {
        label: "Completed",
        className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        dot: "bg-emerald-400",
    },
    cancelled: {
        label: "Cancelled",
        className: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        dot: "bg-rose-400",
    },
    expired: {
        label: "Expired",
        className: "bg-white/5 text-white/50 border-white/10",
        dot: "bg-white/40",
    },
};

const BookingDataStatus = ({ status }: BookingDataStatusProps) => {
    const style = statusStyles[status] ?? {
        label: status,
        className: "bg-white/5 text-white/60 border-white/10",
        dot: "bg-white/40",
    };

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${style.className}`}
        >
            <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
            {style.label}
        </span>
    );
};

export default BookingDataStatus;
