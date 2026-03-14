import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { BottomNav, type Page } from "./components/BottomNav";
import { Dashboard } from "./components/pages/Dashboard";
import { Leaderboard } from "./components/pages/Leaderboard";
import { Matches } from "./components/pages/Matches";
import { MyTeams } from "./components/pages/MyTeams";
import { TeamBuilder } from "./components/pages/TeamBuilder";
import { Wallet } from "./components/pages/Wallet";
import { useLiveScores } from "./hooks/useLiveScores";

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [walletBalance, setWalletBalance] = useState(500);

  const { livePoints } = useLiveScores({ isActive: page === "teambuilder" });

  const handleBalanceChange = (delta: number) => {
    setWalletBalance((prev) => Math.max(0, prev + delta));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header
        className="sticky top-0 z-40 flex items-center justify-between px-4 py-3 border-b border-border/50"
        style={{
          background: "oklch(0.08 0.016 268 / 0.95)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl">🏏</span>
          <span className="font-display font-black text-xl text-gradient-gold">
            INDIA11
          </span>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/30 cursor-pointer"
          style={{ background: "oklch(0.78 0.17 68 / 0.08)" }}
          onClick={() => setPage("wallet")}
          data-ocid="header.wallet.button"
        >
          <span className="text-xs">💰</span>
          <span className="font-bold text-sm text-primary">
            ₹{walletBalance.toLocaleString()}
          </span>
        </button>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto">
        {page === "dashboard" && (
          <Dashboard walletBalance={walletBalance} onNavigate={setPage} />
        )}
        {page === "matches" && <Matches onNavigate={setPage} />}
        {page === "teambuilder" && <TeamBuilder livePoints={livePoints} />}
        {page === "myteams" && <MyTeams onNavigate={setPage} />}
        {page === "leaderboard" && <Leaderboard />}
        {page === "wallet" && (
          <Wallet
            balance={walletBalance}
            onBalanceChange={handleBalanceChange}
          />
        )}
      </main>

      <BottomNav current={page} onChange={setPage} />

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "oklch(0.14 0.025 265)",
            border: "1px solid oklch(0.22 0.028 265)",
            color: "oklch(0.96 0.008 60)",
          },
        }}
      />
    </div>
  );
}
