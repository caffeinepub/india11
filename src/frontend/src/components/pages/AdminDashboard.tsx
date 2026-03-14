import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Bike,
  Car,
  CheckCircle2,
  Layers,
  Shield,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { VehicleCategory, VehicleType } from "../../backend.d";
import { useAllBookings, useAllVehicles } from "../../hooks/useQueries";
import { StatusBadge } from "../StatusBadge";

export function AdminDashboard() {
  const { data: bookings, isLoading: bookingsLoading } = useAllBookings();
  const { data: vehicles, isLoading: vehiclesLoading } = useAllVehicles();

  const totalBookings = bookings?.length ?? 0;
  const totalVehicles = vehicles?.length ?? 0;
  const verifiedVehicles = vehicles?.filter((v) => v.verified).length ?? 0;
  const completedRides =
    bookings?.filter((b) => b.status === "completed").length ?? 0;

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/20 text-destructive text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            Admin Panel
          </div>
          <h1 className="font-display text-3xl font-bold mb-1">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            Monitor all bookings and registered vehicles
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            {
              label: "Total Bookings",
              value: totalBookings,
              icon: Layers,
              color: "text-primary",
              bg: "bg-primary/10",
            },
            {
              label: "Total Vehicles",
              value: totalVehicles,
              icon: Car,
              color: "text-chart-2",
              bg: "bg-chart-2/10",
            },
            {
              label: "Verified Vehicles",
              value: verifiedVehicles,
              icon: ShieldCheck,
              color: "text-chart-3",
              bg: "bg-chart-3/10",
            },
            {
              label: "Completed Rides",
              value: completedRides,
              icon: CheckCircle2,
              color: "text-chart-2",
              bg: "bg-chart-2/10",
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

        {/* Tables */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Tabs defaultValue="bookings">
            <TabsList className="bg-secondary/30 border border-border/30 p-1 rounded-xl mb-6">
              <TabsTrigger
                value="bookings"
                data-ocid="admin.bookings_table"
                className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                <Layers className="w-3.5 h-3.5 mr-1.5" />
                All Bookings
                {totalBookings > 0 && (
                  <span className="ml-2 px-1.5 py-0.5 text-xs rounded-full bg-primary/15 text-primary font-semibold">
                    {totalBookings}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="vehicles"
                data-ocid="admin.vehicles_table"
                className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                <Car className="w-3.5 h-3.5 mr-1.5" />
                All Vehicles
                {totalVehicles > 0 && (
                  <span className="ml-2 px-1.5 py-0.5 text-xs rounded-full bg-chart-2/15 text-chart-2 font-semibold">
                    {totalVehicles}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            {/* Bookings Table */}
            <TabsContent value="bookings">
              {bookingsLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-12 rounded-xl" />
                  ))}
                </div>
              ) : !bookings?.length ? (
                <div className="flex flex-col items-center justify-center py-20 bg-card border border-border/30 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-3">
                    <Layers className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    No bookings yet
                  </p>
                </div>
              ) : (
                <div className="bg-card border border-border/50 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border/30 bg-secondary/20">
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            ID
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Type
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Pickup
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Drop
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Status
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Fare
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Passenger
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((booking) => (
                          <tr
                            key={String(booking.id)}
                            className="border-b border-border/20 hover:bg-secondary/10 transition-colors"
                          >
                            <td className="px-4 py-3 text-xs text-muted-foreground font-mono">
                              #{String(booking.id)}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1.5">
                                {booking.vehicleType === VehicleType.cab ? (
                                  <Car className="w-3.5 h-3.5 text-primary" />
                                ) : (
                                  <Bike className="w-3.5 h-3.5 text-chart-2" />
                                )}
                                <span className="capitalize text-xs">
                                  {booking.vehicleType}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-xs max-w-[140px] truncate">
                              {booking.pickupLocation}
                            </td>
                            <td className="px-4 py-3 text-xs text-muted-foreground max-w-[140px] truncate">
                              {booking.dropLocation}
                            </td>
                            <td className="px-4 py-3">
                              <StatusBadge status={booking.status} />
                            </td>
                            <td className="px-4 py-3 text-xs font-medium">
                              {booking.fare > 0 ? `₹${booking.fare}` : "—"}
                            </td>
                            <td className="px-4 py-3 text-xs text-muted-foreground font-mono max-w-[100px] truncate">
                              {booking.passenger.toString().slice(0, 12)}...
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* Vehicles Table */}
            <TabsContent value="vehicles">
              {vehiclesLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-12 rounded-xl" />
                  ))}
                </div>
              ) : !vehicles?.length ? (
                <div className="flex flex-col items-center justify-center py-20 bg-card border border-border/30 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-3">
                    <Car className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    No vehicles registered
                  </p>
                </div>
              ) : (
                <div className="bg-card border border-border/50 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border/30 bg-secondary/20">
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            ID
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Owner
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Vehicle No.
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Model
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Type
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Category
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Verified
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {vehicles.map((vehicle) => (
                          <tr
                            key={String(vehicle.id)}
                            className="border-b border-border/20 hover:bg-secondary/10 transition-colors"
                          >
                            <td className="px-4 py-3 text-xs text-muted-foreground font-mono">
                              #{String(vehicle.id)}
                            </td>
                            <td className="px-4 py-3 text-xs font-medium">
                              {vehicle.ownerName}
                            </td>
                            <td className="px-4 py-3 text-xs font-mono text-primary">
                              {vehicle.vehicleNumber}
                            </td>
                            <td className="px-4 py-3 text-xs">
                              {vehicle.modelName}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1.5">
                                {vehicle.vehicleType === VehicleType.cab ? (
                                  <Car className="w-3.5 h-3.5 text-primary" />
                                ) : (
                                  <Bike className="w-3.5 h-3.5 text-chart-2" />
                                )}
                                <span className="capitalize text-xs">
                                  {vehicle.vehicleType}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`text-xs px-2 py-0.5 rounded-full ${
                                  vehicle.category ===
                                  VehicleCategory.commercial
                                    ? "bg-chart-3/15 text-chart-3"
                                    : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {vehicle.category === VehicleCategory.commercial
                                  ? "Commercial"
                                  : "Private"}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              {vehicle.verified ? (
                                <span className="flex items-center gap-1 text-xs text-chart-2">
                                  <ShieldCheck className="w-3.5 h-3.5" />
                                  Verified
                                </span>
                              ) : (
                                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                  <Shield className="w-3.5 h-3.5" />
                                  Pending
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Footer note */}
        <div className="mt-6 text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
          <Users className="w-3.5 h-3.5" />
          Admin view — data refreshes automatically
        </div>
      </div>
    </div>
  );
}
