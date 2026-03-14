import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { type Contest, MATCHES, type Match } from "../../data/mockData";
import { useLiveScores } from "../../hooks/useLiveScores";
import type { Page } from "../BottomNav";
import { LiveScorePanel } from "./LiveScorePanel";

interface MatchesProps {
  onNavigate: (page: Page) => void;
}

type Filter = "All" | "Live" | "Upcoming" | "Completed";

function ContestCard({ contest }: { contest: Contest }) {
  const fillPct = Math.round((contest.filledSpots / contest.totalSpots) * 100);
  return (
    <div className="bg-accent/30 rounded-xl p-3 border border-border/50">
      <div className="flex items-center justify-between mb-2">
        <p className="font-semibold text-sm">{contest.name}</p>
        <p className="text-xs font-bold text-primary">
          ₹
          {contest.prize >= 100000
            ? `${contest.prize / 100000}L`
            : contest.prize >= 1000
              ? `${contest.prize / 1000}K`
              : contest.prize}
        </p>
      </div>
      <div className="h-1.5 rounded-full bg-muted mb-2">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${fillPct}%` }}
        />
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-muted-foreground">Entry</p>
          <p className="text-xs font-bold">
            {contest.entryFee === 0 ? "FREE" : `₹${contest.entryFee}`}
          </p>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-muted-foreground">Spots Left</p>
          <p className="text-xs font-bold">
            {(contest.totalSpots - contest.filledSpots).toLocaleString()}
          </p>
        </div>
        <Button
          size="sm"
          data-ocid="contest.join.button"
          className="text-xs h-7 px-3 bg-primary text-primary-foreground font-semibold"
        >
          Join
        </Button>
      </div>
    </div>
  );
}

function MatchCard({
  match,
  onViewContests,
  onViewLive,
  liveScore,
}: {
  match: Match;
  onViewContests: (m: Match) => void;
  onViewLive?: () => void;
  liveScore?: string;
}) {
  const isLive = match.status === "Live";
  const badgeClass = isLive
    ? "badge-live"
    : match.status === "Upcoming"
      ? "badge-upcoming"
      : "badge-completed";
  const badgeLabel = isLive
    ? "● LIVE"
    : match.status === "Upcoming"
      ? "UPCOMING"
      : "COMPLETED";

  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <Badge className={`${badgeClass} text-[10px] px-2 py-0.5 border`}>
          {badgeLabel}
        </Badge>
        <span className="text-[10px] text-muted-foreground">
          {match.dateTime}
        </span>
      </div>
      <div className="flex items-center justify-between mb-3">
        <div className="text-center flex-1">
          <p className="font-display font-bold text-2xl">{match.team1Short}</p>
          {(liveScore ?? match.team1Score) && (
            <p
              className={`mt-0.5 font-mono ${
                isLive
                  ? "text-xs font-bold"
                  : "text-[11px] text-muted-foreground"
              }`}
              style={isLive ? { color: "oklch(0.88 0.12 68)" } : undefined}
            >
              {liveScore ?? match.team1Score}
            </p>
          )}
        </div>
        <div className="text-center px-4">
          <p className="text-sm font-bold text-muted-foreground">VS</p>
          {isLive && (
            <p className="text-[10px] text-destructive font-semibold animate-pulse">
              LIVE
            </p>
          )}
        </div>
        <div className="text-center flex-1">
          <p className="font-display font-bold text-2xl">{match.team2Short}</p>
          {match.team2Score && (
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {match.team2Score}
            </p>
          )}
        </div>
      </div>
      {match.result && (
        <p
          className="text-xs text-center mb-2"
          style={{ color: "oklch(0.68 0.18 155)" }}
        >
          {match.result}
        </p>
      )}
      <p className="text-[10px] text-muted-foreground text-center mb-3">
        {match.venue}
      </p>

      {/* Live Points Button for live match */}
      {isLive && onViewLive && (
        <button
          type="button"
          data-ocid="matches.live_points.button"
          onClick={onViewLive}
          className="w-full mb-2 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold border transition-all hover:bg-green-500/10"
          style={{
            borderColor: "oklch(0.68 0.18 155 / 0.4)",
            color: "oklch(0.68 0.18 155)",
            background: "oklch(0.68 0.18 155 / 0.06)",
          }}
        >
          <span
            className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "oklch(0.68 0.18 155)" }}
          />
          ↑ Live Points
        </button>
      )}

      {match.status !== "Completed" && match.contests.length > 0 && (
        <Button
          size="sm"
          data-ocid="match.view_contests.button"
          className="w-full bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 font-semibold text-xs"
          onClick={() => onViewContests(match)}
        >
          {match.contests.length} Contests Available
        </Button>
      )}
    </div>
  );
}

export function Matches({ onNavigate: _onNavigate }: MatchesProps) {
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [liveSheetOpen, setLiveSheetOpen] = useState(false);

  const { livePoints, liveMatchScore, pointDeltas } = useLiveScores({
    isActive: true,
  });

  const filtered = MATCHES.filter((m) =>
    filter === "All" ? true : m.status === filter,
  );
  const FILTERS: Filter[] = ["All", "Live", "Upcoming", "Completed"];

  return (
    <div className="pb-24 px-4">
      <div className="pt-4 mb-4">
        <h1 className="font-display font-bold text-xl">Matches</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Select a match to play
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            data-ocid={`matches.${f.toLowerCase()}.tab`}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              filter === f
                ? "bg-primary text-primary-foreground"
                : "bg-accent/30 text-muted-foreground border border-border/50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="space-y-4"
        >
          {filtered.map((match, i) => (
            <motion.div
              key={match.id}
              data-ocid={`matches.item.${i + 1}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <MatchCard
                match={match}
                onViewContests={setSelectedMatch}
                onViewLive={
                  match.id === "m1" ? () => setLiveSheetOpen(true) : undefined
                }
                liveScore={match.id === "m1" ? liveMatchScore : undefined}
              />
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div
              data-ocid="matches.empty_state"
              className="text-center py-12 text-muted-foreground"
            >
              <p className="font-display text-4xl mb-2">🏏</p>
              <p>No {filter.toLowerCase()} matches</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Contests Dialog */}
      <Dialog
        open={!!selectedMatch}
        onOpenChange={() => setSelectedMatch(null)}
      >
        <DialogContent
          data-ocid="matches.contests.dialog"
          className="max-w-sm mx-auto"
          style={{
            background: "oklch(0.12 0.022 265)",
            border: "1px solid oklch(0.22 0.028 265)",
          }}
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {selectedMatch?.team1Short} vs {selectedMatch?.team2Short}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {selectedMatch?.contests.map((c) => (
              <ContestCard key={c.id} contest={c} />
            ))}
          </div>
          <Button
            data-ocid="matches.close_contests.button"
            variant="outline"
            className="w-full border-border/50 text-muted-foreground"
            onClick={() => setSelectedMatch(null)}
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Live Points Sheet */}
      <Sheet open={liveSheetOpen} onOpenChange={setLiveSheetOpen}>
        <SheetContent
          data-ocid="matches.live_points.sheet"
          side="bottom"
          className="rounded-t-2xl border-t border-border/40 px-4 pb-8"
          style={{ background: "oklch(0.10 0.018 265)" }}
        >
          <SheetHeader className="mb-4">
            <SheetTitle className="font-display text-left">
              Live Fantasy Points
            </SheetTitle>
          </SheetHeader>
          <LiveScorePanel livePoints={livePoints} pointDeltas={pointDeltas} />
        </SheetContent>
      </Sheet>
    </div>
  );
}
