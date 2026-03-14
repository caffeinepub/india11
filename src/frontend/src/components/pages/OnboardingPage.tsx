import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Bike, Car, CheckCircle2, Phone, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  useSetDriverProfile,
  useSetPassengerProfile,
} from "../../hooks/useQueries";

type UserType = "passenger" | "driver" | null;

interface OnboardingPageProps {
  onComplete: () => void;
  defaultType?: UserType;
}

export function OnboardingPage({
  onComplete,
  defaultType = null,
}: OnboardingPageProps) {
  const [userType, setUserType] = useState<UserType>(defaultType);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});

  const setPassenger = useSetPassengerProfile();
  const setDriver = useSetDriverProfile();

  const isPending = setPassenger.isPending || setDriver.isPending;

  const validate = () => {
    const newErrors: { name?: string; contact?: string } = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!contact.trim()) newErrors.contact = "Contact number is required";
    else if (!/^[+\d\s-]{7,15}$/.test(contact.trim()))
      newErrors.contact = "Enter a valid phone number";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userType || !validate()) return;

    if (userType === "passenger") {
      await setPassenger.mutateAsync({
        name: name.trim(),
        contact: contact.trim(),
      });
    } else {
      await setDriver.mutateAsync({
        name: name.trim(),
        contact: contact.trim(),
      });
    }
    onComplete();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 pt-20">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-chart-2/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/15 border border-primary/25 mb-4">
            <CheckCircle2 className="w-7 h-7 text-primary" />
          </div>
          <h1 className="font-display text-3xl font-bold mb-2">
            Welcome to RideBook
          </h1>
          <p className="text-muted-foreground">
            Set up your profile to get started
          </p>
        </div>

        <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-card">
          {/* Step 1: Choose role */}
          <div className="mb-6">
            <p className="text-sm font-medium text-foreground mb-3">
              I want to...
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                data-ocid="onboarding.passenger_radio"
                type="button"
                onClick={() => setUserType("passenger")}
                className={`flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-all ${
                  userType === "passenger"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border/50 bg-secondary/30 text-muted-foreground hover:border-border hover:text-foreground"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    userType === "passenger" ? "bg-primary/20" : "bg-muted"
                  }`}
                >
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Book Rides</div>
                  <div className="text-xs opacity-70">Passenger</div>
                </div>
              </button>

              <button
                data-ocid="onboarding.driver_radio"
                type="button"
                onClick={() => setUserType("driver")}
                className={`flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-all ${
                  userType === "driver"
                    ? "border-chart-2 bg-chart-2/10 text-chart-2"
                    : "border-border/50 bg-secondary/30 text-muted-foreground hover:border-border hover:text-foreground"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    userType === "driver" ? "bg-chart-2/20" : "bg-muted"
                  }`}
                >
                  <Bike className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Drive & Earn</div>
                  <div className="text-xs opacity-70">Driver</div>
                </div>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {userType && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="name" className="text-sm font-medium">
                    Full Name
                  </Label>
                  <div className="relative mt-1.5">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="name"
                      data-ocid="onboarding.name_input"
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      className={`pl-10 bg-secondary/30 border-border/50 focus:border-primary ${errors.name ? "border-destructive" : ""}`}
                      autoComplete="name"
                    />
                  </div>
                  {errors.name && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="contact" className="text-sm font-medium">
                    Contact Number
                  </Label>
                  <div className="relative mt-1.5">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="contact"
                      data-ocid="onboarding.contact_input"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        setErrors((prev) => ({ ...prev, contact: undefined }));
                      }}
                      className={`pl-10 bg-secondary/30 border-border/50 focus:border-primary ${errors.contact ? "border-destructive" : ""}`}
                      autoComplete="tel"
                    />
                  </div>
                  {errors.contact && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.contact}
                    </p>
                  )}
                </div>

                <Button
                  data-ocid="onboarding.submit_button"
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-sm font-bold h-11 rounded-xl mt-2"
                >
                  {isPending ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Setting up profile...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Get Started
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
