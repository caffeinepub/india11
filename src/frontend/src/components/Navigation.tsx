import { Button } from "@/components/ui/button";
import { Car, LogIn, LogOut, MapPin, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { UserRole } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCallerProfile } from "../hooks/useQueries";

type View = "landing" | "onboarding" | "passenger" | "driver" | "admin";

interface NavigationProps {
  currentView: View;
  userRole: UserRole | null | undefined;
  onNavigate: (view: View) => void;
}

export function Navigation({
  currentView,
  userRole,
  onNavigate,
}: NavigationProps) {
  const { login, clear, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const { data: profile } = useCallerProfile();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLoggedIn = !!identity;
  const userName =
    profile?.passengerProfile?.name || profile?.driverProfile?.name || "User";

  const navLinks = (() => {
    if (!isLoggedIn) return [];
    if (userRole === UserRole.admin) {
      return [
        { label: "Bookings", view: "admin" as View, id: "nav.book_ride_link" },
      ];
    }
    if (userRole === UserRole.user && profile?.driverProfile) {
      return [
        {
          label: "Dashboard",
          view: "driver" as View,
          id: "nav.book_ride_link",
        },
        {
          label: "My Vehicles",
          view: "driver" as View,
          id: "nav.vehicles_link",
        },
      ];
    }
    if (userRole === UserRole.user && profile?.passengerProfile) {
      return [
        {
          label: "Book a Ride",
          view: "passenger" as View,
          id: "nav.book_ride_link",
        },
        {
          label: "My Rides",
          view: "passenger" as View,
          id: "nav.my_rides_link",
        },
      ];
    }
    return [];
  })();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <button
          type="button"
          onClick={() =>
            onNavigate(
              isLoggedIn && userRole !== UserRole.guest
                ? userRole === UserRole.admin
                  ? "admin"
                  : profile?.driverProfile
                    ? "driver"
                    : "passenger"
                : "landing",
            )
          }
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center glow-sm group-hover:glow-primary transition-all">
            <Car className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">
            Ride<span className="text-gradient-primary">Book</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              data-ocid={link.id}
              onClick={() => onNavigate(link.view)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                currentView === link.view
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Auth Actions */}
        <div className="flex items-center gap-3">
          {isLoggedIn && (
            <span className="hidden md:block text-sm text-muted-foreground">
              {userName}
            </span>
          )}

          {!isLoggedIn ? (
            <Button
              data-ocid="nav.login_button"
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-sm font-semibold"
            >
              <LogIn className="w-4 h-4 mr-1.5" />
              {isLoggingIn ? "Connecting..." : "Login"}
            </Button>
          ) : (
            <Button
              data-ocid="nav.logout_button"
              onClick={clear}
              variant="outline"
              size="sm"
              className="border-border/60 text-muted-foreground hover:text-foreground hover:border-border"
            >
              <LogOut className="w-4 h-4 mr-1.5" />
              Logout
            </Button>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden w-9 h-9 rounded-lg border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && navLinks.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-border/30 bg-background/95"
          >
            <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  data-ocid={link.id}
                  onClick={() => {
                    onNavigate(link.view);
                    setMobileOpen(false);
                  }}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium text-left transition-all flex items-center gap-2 ${
                    currentView === link.view
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
