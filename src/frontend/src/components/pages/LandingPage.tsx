import { Button } from "@/components/ui/button";
import {
  Bike,
  Car,
  ChevronRight,
  Clock,
  DollarSign,
  MapPin,
  Shield,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";

interface LandingPageProps {
  onBookRide: () => void;
  onRegisterDriver: () => void;
}

const features = [
  {
    icon: Clock,
    title: "Lightning Fast Booking",
    description: "Book a ride in under 30 seconds. No hassle, no waiting.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    icon: Shield,
    title: "Safe & Verified",
    description:
      "All drivers are verified with background checks and vehicle inspections.",
    color: "text-chart-2",
    bg: "bg-chart-2/10",
    border: "border-chart-2/20",
  },
  {
    icon: DollarSign,
    title: "Earn While You Drive",
    description:
      "Register your cab or bike and start earning on your own schedule.",
    color: "text-chart-3",
    bg: "bg-chart-3/10",
    border: "border-chart-3/20",
  },
];

const stats = [
  { value: "50K+", label: "Active Riders" },
  { value: "12K+", label: "Verified Drivers" },
  { value: "4.9★", label: "Average Rating" },
  { value: "99%", label: "On-Time Rate" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Daily Commuter",
    text: "RideBook has completely changed my morning commute. Reliable, affordable, and always on time.",
    stars: 5,
  },
  {
    name: "Rahul Verma",
    role: "Bike Driver",
    text: "I've doubled my income since registering my bike. The app makes it so easy to find rides.",
    stars: 5,
  },
  {
    name: "Anita Mehta",
    role: "Cab Driver",
    text: "Best platform for drivers. Great support, fair rates, and consistent bookings daily.",
    stars: 5,
  },
];

export function LandingPage({
  onBookRide,
  onRegisterDriver,
}: LandingPageProps) {
  const { login, isLoggingIn } = useInternetIdentity();

  const handleBookRide = () => {
    login();
    onBookRide();
  };

  const handleRegisterDriver = () => {
    login();
    onRegisterDriver();
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-ridebook.dim_1400x600.jpg"
            alt="RideBook hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/85 to-background/60" />
          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.72 0.18 195) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.18 195) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Floating blobs */}
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full bg-chart-2/5 blur-3xl pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 pt-20">
          <div className="max-w-2xl">
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Available in your city — Book now
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl font-bold leading-[1.05] mb-6"
            >
              Your Ride, <span className="text-gradient-primary">Your Way</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl"
            >
              Book a cab or bike in seconds, or register your vehicle to start
              earning. Fast, safe, and always on time.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                data-ocid="landing.book_ride_button"
                onClick={handleBookRide}
                disabled={isLoggingIn}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary font-bold text-base px-8 h-14 rounded-xl group"
              >
                <Car className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                Book a Ride
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </Button>

              <Button
                data-ocid="landing.register_driver_button"
                onClick={handleRegisterDriver}
                disabled={isLoggingIn}
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-accent font-semibold text-base px-8 h-14 rounded-xl group"
              >
                <Bike className="w-5 h-5 mr-2" />
                Register as Driver
              </Button>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex items-center gap-4 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-chart-2" />
                Verified drivers
              </div>
              <div className="w-1 h-1 rounded-full bg-border" />
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-chart-3" />
                4.9 star average
              </div>
              <div className="w-1 h-1 rounded-full bg-border" />
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary" />
                24/7 availability
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground text-xs"
        >
          <div className="w-px h-8 bg-gradient-to-b from-border to-transparent" />
          Scroll to explore
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border/30 bg-card/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-3xl md:text-4xl font-bold text-gradient-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Why Choose <span className="text-gradient-primary">RideBook</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Built for riders and drivers alike — designed to make every journey
            seamless.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -4 }}
                className={`p-6 rounded-2xl border ${feature.border} ${feature.bg} glass-card`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${feature.bg} border ${feature.border} flex items-center justify-center mb-5`}
                >
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-card/20 border-y border-border/30 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* For Riders */}
            <div>
              <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                <Car className="w-5 h-5 text-primary" />
                For Passengers
              </h3>
              <div className="space-y-4">
                {[
                  {
                    step: "01",
                    title: "Create an Account",
                    desc: "Sign in with Internet Identity — no passwords needed.",
                  },
                  {
                    step: "02",
                    title: "Enter Your Destination",
                    desc: "Tell us where you're going and choose bike or cab.",
                  },
                  {
                    step: "03",
                    title: "Get Matched",
                    desc: "A verified driver accepts your ride in minutes.",
                  },
                  {
                    step: "04",
                    title: "Ride & Arrive",
                    desc: "Track your driver and arrive safely at your destination.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center text-primary text-xs font-bold font-display">
                      {item.step}
                    </div>
                    <div>
                      <div className="font-semibold text-sm mb-0.5">
                        {item.title}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {item.desc}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* For Drivers */}
            <div>
              <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                <Bike className="w-5 h-5 text-chart-2" />
                For Drivers
              </h3>
              <div className="space-y-4">
                {[
                  {
                    step: "01",
                    title: "Register Your Vehicle",
                    desc: "Submit your two-wheeler or four-wheeler details.",
                  },
                  {
                    step: "02",
                    title: "Get Verified",
                    desc: "Quick verification process to ensure platform trust.",
                  },
                  {
                    step: "03",
                    title: "Accept Rides",
                    desc: "Browse available bookings and accept the ones you prefer.",
                  },
                  {
                    step: "04",
                    title: "Earn Money",
                    desc: "Complete rides and grow your earnings on your schedule.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-chart-2/15 border border-chart-2/25 flex items-center justify-center text-chart-2 text-xs font-bold font-display">
                      {item.step}
                    </div>
                    <div>
                      <div className="font-semibold text-sm mb-0.5">
                        {item.title}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {item.desc}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Loved by Thousands
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border/50"
            >
              <div className="flex gap-1 mb-4">
                {"★★★★★"
                  .slice(0, t.stars)
                  .split("")
                  .map((_star, j) => (
                    <Star
                      key={`${t.name}-star-${j}`}
                      className="w-4 h-4 text-chart-3 fill-chart-3"
                      aria-hidden="true"
                    />
                  ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{`"${t.text}"`}</p>
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-primary/10 border border-primary/20 p-10 md:p-16 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-chart-2/5" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ready to Ride?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join thousands of riders and drivers on RideBook today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                data-ocid="landing.book_ride_button"
                onClick={handleBookRide}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary font-bold text-base px-10 h-14 rounded-xl"
              >
                <Car className="w-5 h-5 mr-2" />
                Book a Ride Now
              </Button>
              <Button
                data-ocid="landing.register_driver_button"
                onClick={handleRegisterDriver}
                variant="outline"
                size="lg"
                className="border-primary/40 text-foreground hover:bg-primary/10 font-semibold text-base px-10 h-14 rounded-xl"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Become a Driver
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 bg-card/20">
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Car className="w-4 h-4 text-primary" />
            <span className="font-display font-bold text-foreground">
              RideBook
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()}. Built with{" "}
            <span className="text-destructive">♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
