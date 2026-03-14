import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Trophy, Wallet } from "lucide-react";
import { motion } from "motion/react";
import { MATCHES, SAVED_TEAMS, TRANSACTIONS } from "../../data/mockData";
import { useLiveScores } from "../../hooks/useLiveScores";
import type { Page } from "../BottomNav";
import { LiveScorePanel } from "./LiveScorePanel";

interface DashboardProps {
  walletBalance: number;
  onNavigate: (page: Page) => void;
}

export function Dashboard({ walletBalance, onNavigate }: DashboardProps) {
  const liveMatch = MATCHES.find((m) => m.status === "Live");
  const upcomingMatches = MATCHES.filter((m) => m.status === "Upcoming").slice(
    0,
    2,
  );
  const recentWinnings = TRANSACTIONS.filter(
    (t) => t.type === "winnings",
  ).reduce((sum, t) => sum + t.amount, 0);

  const { livePoints, liveMatchScore, pointDeltas } = useLiveScores({
    isActive: true,
  });

  return (
    <div className="pb-24 px-4 space-y-6">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl mt-4"
      >
        <img
          src="/assets/generated/india11-hero.dim_1200x400.jpg"
          alt="INDIA11 Fantasy Cricket"
          className="w-full h-40 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent flex flex-col justify-center px-5">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-1">
            Fantasy Cricket
          </p>
          <h1 className="font-display text-3xl font-bold text-gradient-gold leading-tight">
            INDIA11
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Play. Win. Repeat.
          </p>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-3"
      >
        <button
          type="button"
          className="glass-card rounded-xl p-3 flex flex-col gap-1 text-left"
          onClick={() => onNavigate("wallet")}
          data-ocid="dashboard.wallet.card"
        >
          <Wallet size={16} className="text-primary" />
          <p className="text-[10px] text-muted-foreground">Balance</p>
          <p className="font-display font-bold text-base text-gradient-gold">
            ₹{walletBalance}
          </p>
        </button>
        <div className="glass-card rounded-xl p-3 flex flex-col gap-1">
          <Trophy size={16} className="text-yellow-400" />
          <p className="text-[10px] text-muted-foreground">Winnings</p>
          <p
            className="font-display font-bold text-base"
            style={{ color: "oklch(0.68 0.18 155)" }}
          >
            ₹{recentWinnings}
          </p>
        </div>
        <div className="glass-card rounded-xl p-3 flex flex-col gap-1">
          <TrendingUp size={16} style={{ color: "oklch(0.72 0.18 195)" }} />
          <p className="text-[10px] text-muted-foreground">My Teams</p>
          <p
            className="font-display font-bold text-base"
            style={{ color: "oklch(0.72 0.18 195)" }}
          >
            {SAVED_TEAMS.length}
          </p>
        </div>
      </motion.div>

      {/* Live Match */}
      {liveMatch && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          data-ocid="dashboard.live.card"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display font-semibold text-sm">🔴 Live Now</h2>
            <button
              type="button"
              data-ocid="dashboard.matches.link"
              onClick={() => onNavigate("matches")}
              className="text-xs text-primary flex items-center gap-0.5"
            >
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div className="glass-card rounded-2xl p-4 border gold-border">
            <div className="flex items-center justify-between mb-3">
              <Badge className="badge-live text-[10px] px-2 py-0.5 border">
                ● LIVE
              </Badge>
              <span className="text-[10px] text-muted-foreground">
                {liveMatch.venue}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-center">
                <p className="font-display font-bold text-xl">
                  {liveMatch.team1Short}
                </p>
                <p
                  className="text-xs font-bold font-mono mt-0.5"
                  style={{ color: "oklch(0.88 0.12 68)" }}
                >
                  {liveMatchScore}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-muted-foreground">VS</p>
              </div>
              <div className="text-center">
                <p className="font-display font-bold text-xl">
                  {liveMatch.team2Short}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {liveMatch.team2Score}
                </p>
              </div>
            </div>
            <Button
              size="sm"
              data-ocid="dashboard.join_contest.button"
              className="w-full mt-3 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
              onClick={() => onNavigate("matches")}
            >
              Join Contest
            </Button>
          </div>
        </motion.div>
      )}

      {/* Live Points Panel */}
      {liveMatch && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display font-semibold text-sm flex items-center gap-1.5">
              <span
                className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "oklch(0.62 0.22 29)" }}
              />
              Live Fantasy Points
            </h2>
          </div>
          <LiveScorePanel livePoints={livePoints} pointDeltas={pointDeltas} />
        </motion.div>
      )}

      {/* Upcoming Matches */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-display font-semibold text-sm">
            Upcoming Matches
          </h2>
        </div>
        <div className="space-y-3">
          {upcomingMatches.map((match, i) => (
            <div
              key={match.id}
              data-ocid={`dashboard.match.item.${i + 1}`}
              className="glass-card rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <Badge className="badge-upcoming text-[10px] px-2 py-0.5 border">
                  UPCOMING
                </Badge>
                <span className="text-[10px] text-muted-foreground">
                  {match.dateTime}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <p className="font-display font-bold text-lg">
                  {match.team1Short}
                </p>
                <div className="text-center">
                  <p className="text-[10px] text-muted-foreground">vs</p>
                  <p className="text-[10px] text-primary font-medium">
                    {match.contests.length} contests
                  </p>
                </div>
                <p className="font-display font-bold text-lg">
                  {match.team2Short}
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                data-ocid={`dashboard.create_team.button.${i + 1}`}
                className="w-full mt-2 border-primary/30 text-primary hover:bg-primary/10 text-xs"
                onClick={() => onNavigate("teambuilder")}
              >
                Create Team
              </Button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* My Active Teams */}
      {SAVED_TEAMS.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display font-semibold text-sm">
              My Active Teams
            </h2>
            <button
              type="button"
              data-ocid="dashboard.myteams.link"
              onClick={() => onNavigate("myteams")}
              className="text-xs text-primary flex items-center gap-0.5"
            >
              View all <ArrowRight size={12} />
            </button>
          </div>
          {SAVED_TEAMS.slice(0, 1).map((team) => (
            <div key={team.id} className="glass-card rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">{team.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    IND vs PAK · {team.contestsJoined} contests
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Credits Used</p>
                  <p className="font-bold text-sm text-primary">
                    {team.totalCredits}/100
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Footer */}
      <footer className="text-center py-4">
        <p className="text-[10px] text-muted-foreground">
          © {new Date().getFullYear()}. Built with ♥ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
