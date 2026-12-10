import { updateBookingStatus, type Booking } from "@/api/bookingApi";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

interface BookingActionsProps {
    booking: Booking;
}

const nextStatus: Partial<
    Record<
        Booking["status"],
        { status: "accepted" | "in_progress" | "completed"; label: string }
    >
> = {
    pending: { status: "accepted", label: "Accept" },
    accepted: { status: "in_progress", label: "Start" },
    in_progress: { status: "completed", label: "Complete" },
};

const BookingActions = ({ booking }: BookingActionsProps) => {
    const { token } = useAuth();
    const queryClient = useQueryClient();
    const action = nextStatus[booking.status];

    const { mutate, isPending } = useMutation({
        mutationFn: (status: "accepted" | "in_progress" | "completed") =>
            updateBookingStatus(booking._id, status, token!),
        onSuccess: (data) => {
            toast.success(data.message || "Status updated");
            queryClient.invalidateQueries({ queryKey: ["provider", "bookings"] });
        },
        onError: (error) => {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update booking status"
            );
        },
    });

    if (!action) {
        return <span className="text-xs text-white/40">—</span>;
    }

    return (
        <Button
            size="sm"
            disabled={isPending || !token}
            onClick={() => mutate(action.status)}
        >
            {isPending ? "Updating..." : action.label}
        </Button>
    );
};

export default BookingActions;
