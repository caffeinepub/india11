import { Home, Trophy, Users, Wallet, Zap } from "lucide-react";
import { motion } from "motion/react";

export type Page =
  | "dashboard"
  | "matches"
  | "teambuilder"
  | "myteams"
  | "leaderboard"
  | "wallet";

interface BottomNavProps {
  current: Page;
  onChange: (page: Page) => void;
}

const NAV_ITEMS = [
  { id: "dashboard" as Page, label: "Home", icon: Home },
  { id: "matches" as Page, label: "Matches", icon: Zap },
  { id: "myteams" as Page, label: "My Teams", icon: Users },
  { id: "leaderboard" as Page, label: "Ranks", icon: Trophy },
  { id: "wallet" as Page, label: "Wallet", icon: Wallet },
];

export function BottomNav({ current, onChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-2 py-2">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = current === item.id;
        return (
          <button
            key={item.id}
            type="button"
            data-ocid={`nav.${item.id}.link`}
            onClick={() => onChange(item.id)}
            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 relative"
          >
            {isActive && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 rounded-xl"
                style={{ background: "oklch(0.78 0.17 68 / 0.15)" }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
              />
            )}
            <Icon
              size={20}
              className={
                isActive
                  ? "text-primary relative z-10"
                  : "text-muted-foreground relative z-10"
              }
            />
            <span
              className={`text-[10px] font-medium relative z-10 ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
