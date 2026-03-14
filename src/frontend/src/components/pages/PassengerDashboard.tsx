import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  Bike,
  Car,
  Clock,
  MapPin,
  Navigation,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { RideStatus, VehicleType } from "../../backend.d";
import {
  useCancelBooking,
  useCreateBooking,
  usePassengerBookings,
} from "../../hooks/useQueries";
import { StatusBadge } from "../StatusBadge";

export function PassengerDashboard() {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.cab);
  const [errors, setErrors] = useState<{ pickup?: string; drop?: string }>({});

  const { data: bookings, isLoading } = usePassengerBookings();
  const createBooking = useCreateBooking();
  const cancelBooking = useCancelBooking();

  const validate = () => {
    const newErrors: { pickup?: string; drop?: string } = {};
    if (!pickup.trim()) newErrors.pickup = "Pickup location is required";
    if (!drop.trim()) newErrors.drop = "Drop location is required";
    if (pickup.trim().toLowerCase() === drop.trim().toLowerCase()) {
      newErrors.drop = "Drop location must be different from pickup";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await createBooking.mutateAsync({
      pickupLocation: pickup.trim(),
      dropLocation: drop.trim(),
      vehicleType,
    });
    setPickup("");
    setDrop("");
    setErrors({});
  };

  const sortedBookings = [...(bookings ?? [])].sort(
    (a, b) => Number(b.id) - Number(a.id),
  );

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl font-bold mb-1">Book a Ride</h1>
          <p className="text-muted-foreground">Where are you headed today?</p>
        </motion.div>

        {/* Booking Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border/50 rounded-2xl p-6 mb-8 shadow-card"
        >
          <form onSubmit={handleBooking} className="space-y-5">
            {/* Vehicle Type Toggle */}
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Vehicle Type
              </Label>
              <div
                data-ocid="booking.vehicle_type_select"
                className="grid grid-cols-2 gap-3"
              >
                <button
                  type="button"
                  onClick={() => setVehicleType(VehicleType.cab)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all ${
                    vehicleType === VehicleType.cab
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border/40 bg-secondary/20 text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  <Car className="w-5 h-5 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-semibold text-sm">Cab</div>
                    <div className="text-xs opacity-60">4-wheeler</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setVehicleType(VehicleType.bike)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all ${
                    vehicleType === VehicleType.bike
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border/40 bg-secondary/20 text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  <Bike className="w-5 h-5 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-semibold text-sm">Bike</div>
                    <div className="text-xs opacity-60">2-wheeler</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Locations */}
            <div className="space-y-3">
              <div>
                <Label htmlFor="pickup" className="text-sm font-medium">
                  Pickup Location
                </Label>
                <div className="relative mt-1.5">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary border-2 border-primary-foreground shadow" />
                  <Input
                    id="pickup"
                    data-ocid="booking.pickup_input"
                    type="text"
                    placeholder="Enter pickup address"
                    value={pickup}
                    onChange={(e) => {
                      setPickup(e.target.value);
                      setErrors((p) => ({ ...p, pickup: undefined }));
                    }}
                    className={`pl-10 bg-secondary/30 border-border/50 focus:border-primary ${errors.pickup ? "border-destructive" : ""}`}
                  />
                </div>
                {errors.pickup && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.pickup}
                  </p>
                )}
              </div>

              {/* Connector line */}
              <div className="flex items-center pl-[22px]">
                <div className="w-px h-4 bg-border/40 ml-[2px]" />
              </div>

              <div>
                <Label htmlFor="drop" className="text-sm font-medium">
                  Drop Location
                </Label>
                <div className="relative mt-1.5">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-destructive" />
                  <Input
                    id="drop"
                    data-ocid="booking.drop_input"
                    type="text"
                    placeholder="Enter destination"
                    value={drop}
                    onChange={(e) => {
                      setDrop(e.target.value);
                      setErrors((p) => ({ ...p, drop: undefined }));
                    }}
                    className={`pl-10 bg-secondary/30 border-border/50 focus:border-primary ${errors.drop ? "border-destructive" : ""}`}
                  />
                </div>
                {errors.drop && (
                  <p className="text-destructive text-xs mt-1">{errors.drop}</p>
                )}
              </div>
            </div>

            <Button
              data-ocid="booking.submit_button"
              type="submit"
              disabled={createBooking.isPending}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-sm font-bold h-12 rounded-xl"
            >
              {createBooking.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Finding drivers...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Find a Ride
                </span>
              )}
            </Button>
          </form>
        </motion.div>

        {/* My Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="font-display text-xl font-bold mb-4">My Bookings</h2>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-28 w-full rounded-xl" />
              ))}
            </div>
          ) : sortedBookings.length === 0 ? (
            <div
              data-ocid="booking.empty_state"
              className="flex flex-col items-center justify-center py-16 text-center bg-card border border-border/30 rounded-2xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4">
                <Navigation className="w-6 h-6 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">
                No bookings yet
              </h3>
              <p className="text-muted-foreground text-sm">
                Book your first ride above!
              </p>
            </div>
          ) : (
            <div data-ocid="booking.list" className="space-y-3">
              <AnimatePresence>
                {sortedBookings.map((booking, idx) => (
                  <motion.div
                    key={String(booking.id)}
                    data-ocid={`booking.item.${idx + 1}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-card border border-border/40 rounded-xl p-4 hover:border-border transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2.5">
                          {booking.vehicleType === VehicleType.cab ? (
                            <Car className="w-4 h-4 text-primary flex-shrink-0" />
                          ) : (
                            <Bike className="w-4 h-4 text-chart-2 flex-shrink-0" />
                          )}
                          <span className="text-sm font-semibold capitalize">
                            {booking.vehicleType}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            #{String(booking.id)}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                            <span className="text-foreground truncate">
                              {booking.pickupLocation}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-3.5 h-3.5 text-destructive flex-shrink-0" />
                            <span className="text-muted-foreground truncate">
                              {booking.dropLocation}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <StatusBadge status={booking.status} />
                        {booking.status === RideStatus.pending && (
                          <Button
                            data-ocid={`booking.cancel_button.${idx + 1}`}
                            onClick={() => cancelBooking.mutate(booking.id)}
                            disabled={cancelBooking.isPending}
                            size="sm"
                            variant="outline"
                            className="text-xs h-7 border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive"
                          >
                            Cancel
                          </Button>
                        )}
                        {booking.status === RideStatus.accepted && (
                          <div className="flex items-center gap-1 text-xs text-chart-2">
                            <Clock className="w-3 h-3" />
                            Driver en route
                          </div>
                        )}
                        {booking.status === RideStatus.inProgress && (
                          <div className="flex items-center gap-1 text-xs text-chart-3">
                            <Navigation className="w-3 h-3" />
                            In Progress
                          </div>
                        )}
                      </div>
                    </div>

                    {booking.fare > 0 && (
                      <div className="mt-3 pt-3 border-t border-border/30 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          Estimated fare
                        </span>
                        <span className="font-semibold text-foreground">
                          ₹{booking.fare}
                        </span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {sortedBookings.some((b) => b.status === RideStatus.pending) && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground px-1 mt-2">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Pending bookings auto-refresh every 10 seconds
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
