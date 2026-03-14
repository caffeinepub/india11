import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // ------------- Types -------------
  public type VehicleType = { #bike; #cab };
  public type Role = { #admin; #driver; #passenger };
  public type VehicleCategory = { #privateVehicle; #commercial };
  public type RideStatus = {
    #pending;
    #accepted;
    #inProgress;
    #completed;
    #cancelled;
  };

  public type Vehicle = {
    id : Nat;
    ownerName : Text;
    contactNumber : Text;
    vehicleType : VehicleType;
    category : VehicleCategory;
    vehicleNumber : Text;
    modelName : Text;
    verified : Bool;
    driver : Principal;
  };

  public type RideBooking = {
    id : Nat;
    passenger : Principal;
    pickupLocation : Text;
    dropLocation : Text;
    vehicleType : VehicleType;
    status : RideStatus;
    driver : ?Principal;
    fare : Float;
  };

  public type PassengerProfile = {
    name : Text;
    contact : Text;
  };

  public type DriverProfile = {
    name : Text;
    contact : Text;
  };

  public type AdminProfile = {};

  public type UserProfile = {
    passengerProfile : ?PassengerProfile;
    driverProfile : ?DriverProfile;
  };

  // ------------- Comparison Modules -------------
  module Vehicle {
    public func compare(a : Vehicle, b : Vehicle) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  module RideBooking {
    public func compare(a : RideBooking, b : RideBooking) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  // ------------- State -------------
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var nextVehicleId = 1;
  var nextBookingId = 1;

  let vehicles = Map.empty<Nat, Vehicle>();
  let bookings = Map.empty<Nat, RideBooking>();

  let passengerProfiles = Map.empty<Principal, PassengerProfile>();
  let driverProfiles = Map.empty<Principal, DriverProfile>();

  // Helper function to check if caller is driver
  func assertIsDriver(caller : Principal) {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Permission Denied: User must be authenticated");
    };
    switch (driverProfiles.get(caller)) {
      case (null) { Runtime.trap("Permission Denied: Should be of type driver") };
      case (_) {};
    };
  };

  // Helper function to check if caller is passenger
  func assertIsPassenger(caller : Principal) {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Permission Denied: User must be authenticated");
    };
    switch (passengerProfiles.get(caller)) {
      case (null) { Runtime.trap("Permission Denied: Should be of type passenger") };
      case (_) {};
    };
  };

  // Helper function to get booking
  func getBooking(id : Nat) : RideBooking {
    switch (bookings.get(id)) {
      case (null) { Runtime.trap("Booking does not exist") };
      case (?booking) { booking };
    };
  };

  // ------------- User Profile Management (Required by Frontend) -------------
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    ?{
      passengerProfile = passengerProfiles.get(caller);
      driverProfile = driverProfiles.get(caller);
    };
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    ?{
      passengerProfile = passengerProfiles.get(user);
      driverProfile = driverProfiles.get(user);
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    switch (profile.passengerProfile) {
      case (?p) { passengerProfiles.add(caller, p) };
      case (null) { passengerProfiles.remove(caller) };
    };
    switch (profile.driverProfile) {
      case (?d) { driverProfiles.add(caller, d) };
      case (null) { driverProfiles.remove(caller) };
    };
  };

  // ------------- User Management -------------
  public shared ({ caller }) func setPassengerProfile(name : Text, contact : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can set profiles");
    };
    passengerProfiles.add(caller, { name; contact });
  };

  public shared ({ caller }) func setDriverProfile(name : Text, contact : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can set profiles");
    };
    driverProfiles.add(caller, { name; contact });
  };

  // ------------- Vehicle Management -------------
  public shared ({ caller }) func registerVehicle(ownerName : Text, contactNumber : Text, vehicleType : VehicleType, category : VehicleCategory, vehicleNumber : Text, modelName : Text) : async () {
    assertIsDriver(caller);

    let vehicle : Vehicle = {
      id = nextVehicleId;
      ownerName;
      contactNumber;
      vehicleType;
      category;
      vehicleNumber;
      driver = caller;
      modelName;
      verified = false;
    };

    vehicles.add(nextVehicleId, vehicle);
    nextVehicleId += 1;
  };

  public query ({ caller }) func getVehiclesByDriver(driver : Principal) : async [Vehicle] {
    if (caller != driver and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own vehicles");
    };
    vehicles.values().toArray().filter(func(v) { v.driver == driver }).sort();
  };

  func getVehicle(id : Nat) : Vehicle {
    switch (vehicles.get(id)) {
      case (null) { Runtime.trap("Vehicle does not exist") };
      case (?vehicle) { vehicle };
    };
  };

  // ------------- Ride Booking Management -------------
  public shared ({ caller }) func createBooking(pickupLocation : Text, dropLocation : Text, vehicleType : VehicleType) : async Nat {
    assertIsPassenger(caller);

    let booking : RideBooking = {
      id = nextBookingId;
      passenger = caller;
      pickupLocation;
      dropLocation;
      vehicleType;
      status = #pending;
      driver = null;
      fare = 0.0;
    };

    bookings.add(nextBookingId, booking);
    nextBookingId += 1;
    booking.id;
  };

  public query ({ caller }) func getAvailableBookings() : async [RideBooking] {
    assertIsDriver(caller);
    // Returns bookings with status pending
    bookings.values().toArray().filter(func(b) { b.status == #pending }).sort();
  };

  public query ({ caller }) func getBookingsByPassenger(passenger : Principal) : async [RideBooking] {
    if (caller != passenger and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own bookings");
    };
    bookings.values().toArray().filter(func(b) { b.passenger == passenger }).sort();
  };

  public query ({ caller }) func getBookingsByDriver(driver : Principal) : async [RideBooking] {
    if (caller != driver and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own bookings");
    };
    bookings.values().toArray().filter(func(b) { b.driver == ?driver }).sort();
  };

  public shared ({ caller }) func acceptBooking(bookingId : Nat) : async () {
    assertIsDriver(caller);
    let booking = getBooking(bookingId);

    if (booking.status != #pending) {
      Runtime.trap("Booking is not available for acceptance");
    };

    let updatedBooking = {
      booking with status = #accepted;
      driver = ?caller;
    };

    bookings.add(bookingId, updatedBooking);
  };

  public shared ({ caller }) func startRide(bookingId : Nat) : async () {
    assertIsDriver(caller);
    let booking = getBooking(bookingId);
    if (booking.driver != ?caller) {
      Runtime.trap("Only the assigned driver can start the ride");
    };

    if (booking.status != #accepted) {
      Runtime.trap("Cannot start ride in current status");
    };

    let updatedBooking = { booking with status = #inProgress };
    bookings.add(bookingId, updatedBooking);
  };

  public shared ({ caller }) func completeRide(bookingId : Nat) : async () {
    assertIsDriver(caller);
    let booking = getBooking(bookingId);
    if (booking.driver != ?caller) {
      Runtime.trap("Only the assigned driver can complete the ride");
    };

    if (booking.status != #inProgress) {
      Runtime.trap("Cannot complete ride in current status");
    };

    let updatedBooking = { booking with status = #completed };
    bookings.add(bookingId, updatedBooking);
  };

  public shared ({ caller }) func cancelBooking(bookingId : Nat) : async () {
    assertIsPassenger(caller);
    let booking = getBooking(bookingId);
    if (booking.passenger != caller) {
      Runtime.trap("Only the passenger who created the booking can cancel it");
    };

    if (booking.status != #pending) {
      Runtime.trap("Cannot cancel booking in current status");
    };

    let updatedBooking = { booking with status = #cancelled };
    bookings.add(bookingId, updatedBooking);
  };

  public query ({ caller }) func getBookingForUser(bookingId : Nat) : async RideBooking {
    let booking = switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking does not exist") };
      case (?booking) { booking };
    };

    // Allow access to passenger, driver, or admin
    let isPassenger = booking.passenger == caller;
    let isDriver = booking.driver == ?caller;
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    if (not (isPassenger or isDriver or isAdmin)) {
      Runtime.trap("Unauthorized: Can only view bookings you are involved in");
    };

    booking;
  };

  public query ({ caller }) func getBookingPrice(bookingId : Nat) : async Float {
    let booking = switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking does not exist") };
      case (?booking) { booking };
    };

    // Allow access to passenger, driver, or admin
    let isPassenger = booking.passenger == caller;
    let isDriver = booking.driver == ?caller;
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    if (not (isPassenger or isDriver or isAdmin)) {
      Runtime.trap("Unauthorized: Can only view booking price for bookings you are involved in");
    };

    booking.fare;
  };

  // ------------- Admin-Only Queries -------------
  public query ({ caller }) func getAllVehicles() : async [Vehicle] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can get all vehicles");
    };
    vehicles.values().toArray().sort();
  };

  public query ({ caller }) func getAllBookings() : async [RideBooking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can get all bookings");
    };
    bookings.values().toArray().sort();
  };

  // ------------- Utility Functions for Testing -------------
  public query ({ caller }) func getNextVehicleId() : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can access system state");
    };
    nextVehicleId;
  };

  public query ({ caller }) func getNextBookingId() : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can access system state");
    };
    nextBookingId;
  };
};
