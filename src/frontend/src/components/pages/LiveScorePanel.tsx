import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AnimatePresence, motion } from "motion/react";
import { PLAYERS, type PlayerRole } from "../../data/mockData";
import type { LiveScoreState } from "../../hooks/useLiveScores";

const ROLE_COLORS: Record<PlayerRole, string> = {
  WK: "player-wk",
  BAT: "player-bat",
  AR: "player-ar",
  BOWL: "player-bowl",
};

const TEAM_COLORS: Record<string, string> = {
  IND: "text-orange-400",
  PAK: "text-green-400",
};

interface LiveScorePanelProps {
  livePoints: LiveScoreState["livePoints"];
  pointDeltas: LiveScoreState["pointDeltas"];
}

export function LiveScorePanel({
  livePoints,
  pointDeltas,
}: LiveScorePanelProps) {
  const sortedPlayers = [...PLAYERS].sort(
    (a, b) =>
      (livePoints[b.id] ?? b.fantasyPoints) -
      (livePoints[a.id] ?? a.fantasyPoints),
  );

  return (
    <div
      data-ocid="live_panel.section"
      className="glass-card rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b border-border/40"
        style={{ background: "oklch(0.10 0.02 265 / 0.8)" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="inline-block w-2 h-2 rounded-full animate-pulse"
            style={{ background: "oklch(0.62 0.22 29)" }}
          />
          <span
            className="font-display font-bold text-sm tracking-wider"
            style={{ color: "oklch(0.62 0.22 29)" }}
          >
            LIVE
          </span>
          <span className="text-xs text-muted-foreground font-mono">
            IND vs PAK
          </span>
        </div>
        <p className="text-[10px] text-muted-foreground italic">
          Simulating live updates...
        </p>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-[1fr_auto_auto_auto] gap-2 px-4 py-2 border-b border-border/20">
        <p className="text-[10px] text-muted-foreground font-semibold">
          PLAYER
        </p>
        <p className="text-[10px] text-muted-foreground font-semibold w-8 text-center">
          ROLE
        </p>
        <p className="text-[10px] text-muted-foreground font-semibold w-8 text-center">
          TEAM
        </p>
        <p className="text-[10px] text-muted-foreground font-semibold w-16 text-right">
          PTS
        </p>
      </div>

      <ScrollArea className="h-72">
        <div className="px-3 py-1 space-y-0.5">
          {sortedPlayers.map((player, i) => {
            const pts = livePoints[player.id] ?? player.fantasyPoints;
            const delta = pointDeltas[player.id];
            const ocid = i < 3 ? `live_panel.player.item.${i + 1}` : undefined;

            return (
              <motion.div
                key={player.id}
                layout
                data-ocid={ocid}
                className="grid grid-cols-[1fr_auto_auto_auto] gap-2 items-center px-1 py-2 rounded-lg"
                style={{
                  background: delta
                    ? "oklch(0.68 0.18 155 / 0.07)"
                    : "transparent",
                  transition: "background 0.4s",
                }}
              >
                {/* Rank + Name */}
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[10px] text-muted-foreground w-4 text-right flex-shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-xs font-semibold truncate">
                    {player.name}
                  </p>
                </div>

                {/* Role */}
                <Badge
                  variant="outline"
                  className={`text-[8px] px-1 py-0 font-bold border-current w-8 justify-center ${ROLE_COLORS[player.role]}`}
                >
                  {player.role}
                </Badge>

                {/* Team */}
                <span
                  className={`text-[10px] font-bold w-8 text-center ${TEAM_COLORS[player.realTeam] ?? "text-muted-foreground"}`}
                >
                  {player.realTeam}
                </span>

                {/* Points + Delta */}
                <div className="w-16 flex items-center justify-end gap-1">
                  <span className="text-xs font-bold font-mono tabular-nums">
                    {pts}
                  </span>
                  <AnimatePresence mode="popLayout">
                    {delta && (
                      <motion.span
                        key={`${player.id}-${pts}`}
                        initial={{ opacity: 0, y: 4, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 20,
                        }}
                        className="text-[10px] font-bold"
                        style={{ color: "oklch(0.68 0.18 155)" }}
                      >
                        +{delta}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
