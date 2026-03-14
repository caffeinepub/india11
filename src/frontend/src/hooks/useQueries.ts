import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type {
  RideBooking,
  UserProfile,
  UserRole,
  Vehicle,
  VehicleCategory,
  VehicleType,
} from "../backend.d";
import { useActor } from "./useActor";
import { useInternetIdentity } from "./useInternetIdentity";

// ─── Profile Queries ──────────────────────────────────────────────────────────

export function useCallerProfile() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<UserProfile | null>({
    queryKey: ["callerProfile", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useCallerRole() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<UserRole | null>({
    queryKey: ["callerRole", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<boolean>({
    queryKey: ["isAdmin", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

// ─── Profile Mutations ────────────────────────────────────────────────────────

export function useSetPassengerProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation({
    mutationFn: async ({
      name,
      contact,
    }: { name: string; contact: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setPassengerProfile(name, contact);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["callerProfile", identity?.getPrincipal().toString()],
      });
      queryClient.invalidateQueries({
        queryKey: ["callerRole", identity?.getPrincipal().toString()],
      });
      toast.success("Passenger profile created!");
    },
    onError: () => {
      toast.error("Failed to create profile. Please try again.");
    },
  });
}

export function useSetDriverProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation({
    mutationFn: async ({
      name,
      contact,
    }: { name: string; contact: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setDriverProfile(name, contact);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["callerProfile", identity?.getPrincipal().toString()],
      });
      queryClient.invalidateQueries({
        queryKey: ["callerRole", identity?.getPrincipal().toString()],
      });
      toast.success("Driver profile created!");
    },
    onError: () => {
      toast.error("Failed to create profile. Please try again.");
    },
  });
}

// ─── Booking Queries ──────────────────────────────────────────────────────────

export function usePassengerBookings() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<RideBooking[]>({
    queryKey: ["passengerBookings", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return [];
      return actor.getBookingsByPassenger(identity.getPrincipal());
    },
    enabled: !!actor && !isFetching && !!identity,
    refetchInterval: 10000,
  });
}

export function useDriverBookings() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<RideBooking[]>({
    queryKey: ["driverBookings", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return [];
      return actor.getBookingsByDriver(identity.getPrincipal());
    },
    enabled: !!actor && !isFetching && !!identity,
    refetchInterval: 10000,
  });
}

export function useAvailableBookings() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<RideBooking[]>({
    queryKey: ["availableBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAvailableBookings();
    },
    enabled: !!actor && !isFetching && !!identity,
    refetchInterval: 8000,
  });
}

export function useAllBookings() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<RideBooking[]>({
    queryKey: ["allBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBookings();
    },
    enabled: !!actor && !isFetching && !!identity,
    refetchInterval: 15000,
  });
}

// ─── Booking Mutations ────────────────────────────────────────────────────────

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation({
    mutationFn: async ({
      pickupLocation,
      dropLocation,
      vehicleType,
    }: {
      pickupLocation: string;
      dropLocation: string;
      vehicleType: VehicleType;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createBooking(pickupLocation, dropLocation, vehicleType);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["passengerBookings", identity?.getPrincipal().toString()],
      });
      queryClient.invalidateQueries({ queryKey: ["availableBookings"] });
      toast.success("Ride booked! Finding a driver for you...");
    },
    onError: () => {
      toast.error("Booking failed. Please try again.");
    },
  });
}

export function useAcceptBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation({
    mutationFn: async (bookingId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.acceptBooking(bookingId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["availableBookings"] });
      queryClient.invalidateQueries({
        queryKey: ["driverBookings", identity?.getPrincipal().toString()],
      });
      toast.success("Ride accepted! Head to pickup location.");
    },
    onError: () => {
      toast.error("Failed to accept ride.");
    },
  });
}

export function useStartRide() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation({
    mutationFn: async (bookingId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.startRide(bookingId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["driverBookings", identity?.getPrincipal().toString()],
      });
      toast.success("Ride started!");
    },
    onError: () => {
      toast.error("Failed to start ride.");
    },
  });
}

export function useCompleteRide() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation({
    mutationFn: async (bookingId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.completeRide(bookingId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["driverBookings", identity?.getPrincipal().toString()],
      });
      toast.success("Ride completed!");
    },
    onError: () => {
      toast.error("Failed to complete ride.");
    },
  });
}

export function useCancelBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation({
    mutationFn: async (bookingId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.cancelBooking(bookingId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["passengerBookings", identity?.getPrincipal().toString()],
      });
      queryClient.invalidateQueries({ queryKey: ["availableBookings"] });
      toast.success("Booking cancelled.");
    },
    onError: () => {
      toast.error("Failed to cancel booking.");
    },
  });
}

// ─── Vehicle Queries ──────────────────────────────────────────────────────────

export function useDriverVehicles() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<Vehicle[]>({
    queryKey: ["driverVehicles", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return [];
      return actor.getVehiclesByDriver(identity.getPrincipal());
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useAllVehicles() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<Vehicle[]>({
    queryKey: ["allVehicles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllVehicles();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

// ─── Vehicle Mutations ────────────────────────────────────────────────────────

export function useRegisterVehicle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation({
    mutationFn: async ({
      ownerName,
      contactNumber,
      vehicleType,
      category,
      vehicleNumber,
      modelName,
    }: {
      ownerName: string;
      contactNumber: string;
      vehicleType: VehicleType;
      category: VehicleCategory;
      vehicleNumber: string;
      modelName: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.registerVehicle(
        ownerName,
        contactNumber,
        vehicleType,
        category,
        vehicleNumber,
        modelName,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["driverVehicles", identity?.getPrincipal().toString()],
      });
      queryClient.invalidateQueries({ queryKey: ["allVehicles"] });
      toast.success("Vehicle registered successfully!");
    },
    onError: () => {
      toast.error("Failed to register vehicle.");
    },
  });
}
