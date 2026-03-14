import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Bike,
  Briefcase,
  Car,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  Navigation,
  Plus,
  RefreshCw,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { RideStatus, VehicleCategory, VehicleType } from "../../backend.d";
import {
  useAcceptBooking,
  useAvailableBookings,
  useCompleteRide,
  useDriverBookings,
  useDriverVehicles,
  useStartRide,
} from "../../hooks/useQueries";
import { StatusBadge } from "../StatusBadge";
import { VehicleRegistrationModal } from "./VehicleRegistrationModal";

export function DriverDashboard() {
  const [showRegistration, setShowRegistration] = useState(false);

  const { data: vehicles, isLoading: vehiclesLoading } = useDriverVehicles();
  const {
    data: availableBookings,
    isLoading: availableLoading,
    refetch: refetchAvailable,
  } = useAvailableBookings();
  const { data: myBookings, isLoading: myBookingsLoading } =
    useDriverBookings();

  const acceptBooking = useAcceptBooking();
  const startRide = useStartRide();
  const completeRide = useCompleteRide();

  const activeRides = (myBookings ?? []).filter(
    (b) =>
      b.status === RideStatus.accepted || b.status === RideStatus.inProgress,
  );

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl font-bold mb-1">
            Driver Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage your vehicles and rides
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          {[
            {
              label: "Vehicles",
              value: vehicles?.length ?? 0,
              icon: Car,
              color: "text-primary",
              bg: "bg-primary/10",
            },
            {
              label: "Active Rides",
              value: activeRides.length,
              icon: Navigation,
              color: "text-chart-2",
              bg: "bg-chart-2/10",
            },
            {
              label: "Available Rides",
              value: (availableBookings ?? []).length,
              icon: MapPin,
              color: "text-chart-3",
              bg: "bg-chart-3/10",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-card border border-border/40 rounded-xl p-4"
              >
                <div
                  className={`w-9 h-9 ${stat.bg} rounded-lg flex items-center justify-center mb-2`}
                >
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div
                  className={`font-display text-2xl font-bold ${stat.color}`}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* My Vehicles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border/50 rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-lg font-bold">My Vehicles</h2>
                <Button
                  data-ocid="driver.register_vehicle_button"
                  onClick={() => setShowRegistration(true)}
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow-sm font-semibold h-8 text-xs"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  Register Vehicle
                </Button>
              </div>

              {vehiclesLoading ? (
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <Skeleton key={i} className="h-20 rounded-xl" />
                  ))}
                </div>
              ) : !vehicles?.length ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-3">
                    <Car className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No vehicles registered yet
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Register a vehicle to start earning
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {vehicles.map((vehicle) => (
                    <div
                      key={String(vehicle.id)}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-secondary/20 border border-border/30"
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          vehicle.vehicleType === VehicleType.cab
                            ? "bg-primary/15"
                            : "bg-chart-2/15"
                        }`}
                      >
                        {vehicle.vehicleType === VehicleType.cab ? (
                          <Car className="w-4 h-4 text-primary" />
                        ) : (
                          <Bike className="w-4 h-4 text-chart-2" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-semibold text-sm truncate">
                            {vehicle.modelName}
                          </span>
                          {vehicle.verified ? (
                            <ShieldCheck className="w-3.5 h-3.5 text-chart-2 flex-shrink-0" />
                          ) : (
                            <Shield className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono">
                          {vehicle.vehicleNumber}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`text-xs px-1.5 py-0.5 rounded-md ${
                              vehicle.category === VehicleCategory.commercial
                                ? "bg-chart-3/15 text-chart-3"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {vehicle.category === VehicleCategory.commercial ? (
                              <span className="flex items-center gap-1">
                                <Briefcase className="w-2.5 h-2.5" />
                                Commercial
                              </span>
                            ) : (
                              <span className="flex items-center gap-1">
                                <Home className="w-2.5 h-2.5" />
                                Private
                              </span>
                            )}
                          </span>
                          <span
                            className={`text-xs ${vehicle.verified ? "text-chart-2" : "text-muted-foreground"}`}
                          >
                            {vehicle.verified
                              ? "✓ Verified"
                              : "Pending verification"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Active Rides */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-card border border-border/50 rounded-2xl p-5"
            >
              <h2 className="font-display text-lg font-bold mb-4">
                My Active Rides
              </h2>

              {myBookingsLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-24 rounded-xl" />
                </div>
              ) : activeRides.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center mb-3">
                    <Navigation className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No active rides
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {activeRides.map((ride, idx) => (
                      <motion.div
                        key={String(ride.id)}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3.5 rounded-xl border border-border/30 bg-secondary/15"
                      >
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div>
                            <div className="flex items-center gap-1.5 mb-1.5">
                              {ride.vehicleType === VehicleType.cab ? (
                                <Car className="w-3.5 h-3.5 text-primary" />
                              ) : (
                                <Bike className="w-3.5 h-3.5 text-chart-2" />
                              )}
                              <span className="text-xs font-semibold capitalize">
                                {ride.vehicleType}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                #{String(ride.id)}
                              </span>
                            </div>
                            <div className="text-xs text-foreground">
                              {ride.pickupLocation}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              → {ride.dropLocation}
                            </div>
                          </div>
                          <StatusBadge status={ride.status} />
                        </div>
                        <div className="flex gap-2">
                          {ride.status === RideStatus.accepted && (
                            <Button
                              data-ocid={`active_rides.start_button.${idx + 1}`}
                              onClick={() => startRide.mutate(ride.id)}
                              disabled={startRide.isPending}
                              size="sm"
                              className="flex-1 h-8 text-xs bg-chart-2/15 text-chart-2 hover:bg-chart-2/25 border border-chart-2/30 font-semibold"
                              variant="outline"
                            >
                              <Navigation className="w-3 h-3 mr-1" />
                              Start Ride
                            </Button>
                          )}
                          {ride.status === RideStatus.inProgress && (
                            <Button
                              data-ocid={`active_rides.complete_button.${idx + 1}`}
                              onClick={() => completeRide.mutate(ride.id)}
                              disabled={completeRide.isPending}
                              size="sm"
                              className="flex-1 h-8 text-xs bg-primary/15 text-primary hover:bg-primary/25 border border-primary/30 font-semibold"
                              variant="outline"
                            >
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Complete Ride
                            </Button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Column: Available Rides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border/50 rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold">
                Available Rides
              </h2>
              <button
                type="button"
                onClick={() => refetchAvailable()}
                className="w-7 h-7 rounded-lg bg-secondary/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                title="Refresh"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {availableLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-24 rounded-xl" />
                ))}
              </div>
            ) : !availableBookings?.length ? (
              <div
                data-ocid="available_rides.empty_state"
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">
                  No available rides right now
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Check back shortly
                </p>
              </div>
            ) : (
              <div
                data-ocid="available_rides.list"
                className="space-y-3 max-h-[600px] overflow-y-auto pr-1"
              >
                <AnimatePresence>
                  {availableBookings.map((booking, idx) => (
                    <motion.div
                      key={String(booking.id)}
                      data-ocid={`available_rides.item.${idx + 1}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ delay: idx * 0.04 }}
                      className="p-4 rounded-xl border border-border/30 bg-secondary/15 hover:bg-secondary/25 transition-all"
                    >
                      <div className="flex items-center gap-2 mb-2.5">
                        {booking.vehicleType === VehicleType.cab ? (
                          <Car className="w-4 h-4 text-primary" />
                        ) : (
                          <Bike className="w-4 h-4 text-chart-2" />
                        )}
                        <span className="text-sm font-semibold capitalize">
                          {booking.vehicleType}
                        </span>
                        <span className="text-xs text-muted-foreground ml-auto">
                          #{String(booking.id)}
                        </span>
                      </div>

                      <div className="space-y-1.5 mb-3">
                        <div className="flex items-start gap-2 text-xs">
                          <div className="w-2 h-2 rounded-full bg-primary mt-0.5 flex-shrink-0" />
                          <span className="text-foreground leading-tight">
                            {booking.pickupLocation}
                          </span>
                        </div>
                        <div className="flex items-start gap-2 text-xs">
                          <MapPin className="w-3 h-3 text-destructive mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground leading-tight">
                            {booking.dropLocation}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        {booking.fare > 0 && (
                          <span className="text-xs text-muted-foreground">
                            ₹{booking.fare}
                          </span>
                        )}
                        <Button
                          data-ocid={`available_rides.accept_button.${idx + 1}`}
                          onClick={() => acceptBooking.mutate(booking.id)}
                          disabled={acceptBooking.isPending}
                          size="sm"
                          className="ml-auto h-7 text-xs bg-primary/15 text-primary hover:bg-primary/25 border border-primary/30 font-semibold"
                          variant="outline"
                        >
                          {acceptBooking.isPending ? (
                            <span className="flex items-center gap-1">
                              <span className="w-3 h-3 border border-primary/30 border-t-primary rounded-full animate-spin" />
                              Accepting...
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Accept Ride
                            </span>
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <p className="text-xs text-muted-foreground text-center pt-1">
                  Auto-refreshes every 8 seconds
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <VehicleRegistrationModal
        open={showRegistration}
        onClose={() => setShowRegistration(false)}
      />
    </div>
  );
}
