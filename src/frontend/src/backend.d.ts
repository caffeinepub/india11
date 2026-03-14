import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PassengerProfile {
    contact: string;
    name: string;
}
export interface DriverProfile {
    contact: string;
    name: string;
}
export interface RideBooking {
    id: bigint;
    status: RideStatus;
    vehicleType: VehicleType;
    passenger: Principal;
    fare: number;
    dropLocation: string;
    driver?: Principal;
    pickupLocation: string;
}
export interface Vehicle {
    id: bigint;
    vehicleType: VehicleType;
    verified: boolean;
    ownerName: string;
    vehicleNumber: string;
    modelName: string;
    category: VehicleCategory;
    contactNumber: string;
    driver: Principal;
}
export interface UserProfile {
    driverProfile?: DriverProfile;
    passengerProfile?: PassengerProfile;
}
export enum RideStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    accepted = "accepted",
    inProgress = "inProgress"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum VehicleCategory {
    privateVehicle = "privateVehicle",
    commercial = "commercial"
}
export enum VehicleType {
    cab = "cab",
    bike = "bike"
}
export interface backendInterface {
    acceptBooking(bookingId: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    cancelBooking(bookingId: bigint): Promise<void>;
    completeRide(bookingId: bigint): Promise<void>;
    createBooking(pickupLocation: string, dropLocation: string, vehicleType: VehicleType): Promise<bigint>;
    getAllBookings(): Promise<Array<RideBooking>>;
    getAllVehicles(): Promise<Array<Vehicle>>;
    getAvailableBookings(): Promise<Array<RideBooking>>;
    getBookingForUser(bookingId: bigint): Promise<RideBooking>;
    getBookingPrice(bookingId: bigint): Promise<number>;
    getBookingsByDriver(driver: Principal): Promise<Array<RideBooking>>;
    getBookingsByPassenger(passenger: Principal): Promise<Array<RideBooking>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getNextBookingId(): Promise<bigint>;
    getNextVehicleId(): Promise<bigint>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getVehiclesByDriver(driver: Principal): Promise<Array<Vehicle>>;
    isCallerAdmin(): Promise<boolean>;
    registerVehicle(ownerName: string, contactNumber: string, vehicleType: VehicleType, category: VehicleCategory, vehicleNumber: string, modelName: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setDriverProfile(name: string, contact: string): Promise<void>;
    setPassengerProfile(name: string, contact: string): Promise<void>;
    startRide(bookingId: bigint): Promise<void>;
}
