import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { PLAYERS, type Player, type PlayerRole } from "../../data/mockData";

type RoleFilter = "All" | PlayerRole;

const ROLE_COLORS: Record<PlayerRole, string> = {
  WK: "player-wk",
  BAT: "player-bat",
  AR: "player-ar",
  BOWL: "player-bowl",
};

const MAX_CREDITS = 100;
const MAX_PLAYERS = 11;
const ROLE_LIMITS: Record<PlayerRole, { min: number; max: number }> = {
  WK: { min: 1, max: 4 },
  BAT: { min: 1, max: 6 },
  AR: { min: 1, max: 4 },
  BOWL: { min: 1, max: 6 },
};

function PlayerRow({
  player,
  isSelected,
  isCaptain,
  isVice,
  onToggle,
  onCaptain,
  onVice,
  disabled,
  currentPoints,
}: {
  player: Player;
  isSelected: boolean;
  isCaptain: boolean;
  isVice: boolean;
  onToggle: () => void;
  onCaptain: () => void;
  onVice: () => void;
  disabled: boolean;
  currentPoints: number;
}) {
  return (
    <div
      className={`rounded-xl p-3 border transition-all ${
        isSelected
          ? "border-primary/50 bg-primary/8"
          : disabled
            ? "opacity-50 border-border/30 bg-card/50"
            : "border-border/50 bg-card/80 hover:border-primary/30"
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          data-ocid="teambuilder.player.toggle"
          onClick={onToggle}
          disabled={disabled && !isSelected}
          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
            isSelected
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border/50 bg-transparent"
          }`}
        >
          {isSelected && <Check size={14} />}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-sm truncate">{player.name}</p>
            <Badge
              variant="outline"
              className={`text-[9px] px-1.5 py-0 font-bold border-current ${ROLE_COLORS[player.role]}`}
            >
              {player.role}
            </Badge>
          </div>
          <p className="text-[10px] text-muted-foreground">
            {player.realTeam} · Avg {player.battingAvg} · {player.selectedBy}%
            picked
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-sm font-bold text-primary">{player.credits}cr</p>
          <p
            className="text-[10px] font-mono font-semibold"
            style={{ color: "oklch(0.68 0.18 155)" }}
          >
            {currentPoints}pts
          </p>
        </div>
        {isSelected && (
          <div className="flex flex-col gap-1">
            <button
              type="button"
              data-ocid="teambuilder.captain.button"
              onClick={onCaptain}
              className={`w-6 h-6 rounded-full text-[10px] font-black border-2 flex items-center justify-center transition-all ${
                isCaptain
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/50 text-muted-foreground hover:border-primary/50"
              }`}
            >
              C
            </button>
            <button
              type="button"
              data-ocid="teambuilder.vice_captain.button"
              onClick={onVice}
              className={`w-6 h-6 rounded-full text-[10px] font-black border-2 flex items-center justify-center transition-all ${
                isVice
                  ? "border-yellow-500 bg-yellow-500 text-background"
                  : "border-border/50 text-muted-foreground hover:border-yellow-500/50"
              }`}
            >
              VC
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function TeamBuilder({
  livePoints,
}: { livePoints?: Record<string, number> }) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [captain, setCaptain] = useState<string | null>(null);
  const [vice, setVice] = useState<string | null>(null);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("All");
  const [teamName, setTeamName] = useState("My Team");

  const selectedPlayers = useMemo(
    () => PLAYERS.filter((p) => selected.has(p.id)),
    [selected],
  );

  const usedCredits = useMemo(
    () => selectedPlayers.reduce((s, p) => s + p.credits, 0),
    [selectedPlayers],
  );

  const remaining = MAX_CREDITS - usedCredits;
  const roleCounts = useMemo(() => {
    const counts: Record<PlayerRole, number> = {
      WK: 0,
      BAT: 0,
      AR: 0,
      BOWL: 0,
    };
    for (const p of selectedPlayers) counts[p.role]++;
    return counts;
  }, [selectedPlayers]);

  const filtered = PLAYERS.filter((p) =>
    roleFilter === "All" ? true : p.role === roleFilter,
  );

  const canSelect = (player: Player) => {
    if (selected.has(player.id)) return true;
    if (selected.size >= MAX_PLAYERS) return false;
    if (player.credits > remaining) return false;
    const roleCount = roleCounts[player.role];
    if (roleCount >= ROLE_LIMITS[player.role].max) return false;
    return true;
  };

  const toggle = (player: Player) => {
    const next = new Set(selected);
    if (next.has(player.id)) {
      next.delete(player.id);
      if (captain === player.id) setCaptain(null);
      if (vice === player.id) setVice(null);
    } else {
      next.add(player.id);
    }
    setSelected(next);
  };

  const isValid = () => {
    if (selected.size !== MAX_PLAYERS) return false;
    if (!captain || !vice || captain === vice) return false;
    for (const role of ["WK", "BAT", "AR", "BOWL"] as PlayerRole[]) {
      if (roleCounts[role] < ROLE_LIMITS[role].min) return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!isValid()) {
      toast.error(
        "Complete your team: 11 players, captain, and vice-captain required",
      );
      return;
    }
    toast.success(`Team "${teamName}" saved successfully!`);
  };

  const creditsUsedPct = (usedCredits / MAX_CREDITS) * 100;

  return (
    <div className="pb-28 px-4">
      <div className="pt-4 mb-4">
        <h1 className="font-display font-bold text-xl">Team Builder</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          IND vs PAK · Pick 11 players
        </p>
      </div>

      {/* Team Name Input */}
      <div className="mb-4">
        <input
          data-ocid="teambuilder.name.input"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          placeholder="Team name..."
          className="w-full px-3 py-2 rounded-xl text-sm font-semibold bg-card border border-border/50 focus:outline-none focus:border-primary/50 placeholder:text-muted-foreground"
        />
      </div>

      {/* Stats Bar */}
      <div className="glass-card rounded-xl p-3 mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-[10px] text-muted-foreground">Players</p>
              <p className="font-bold text-sm">
                {selected.size}/{MAX_PLAYERS}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground">Credits Left</p>
              <p
                className={`font-bold text-sm ${
                  remaining < 10 ? "text-destructive" : "text-primary"
                }`}
              >
                {remaining.toFixed(1)}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            {(["WK", "BAT", "AR", "BOWL"] as PlayerRole[]).map((role) => (
              <div key={role} className="text-center">
                <p className={`text-[10px] font-bold ${ROLE_COLORS[role]}`}>
                  {role}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {roleCounts[role]}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="h-1.5 rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${creditsUsedPct}%` }}
          />
        </div>
      </div>

      {/* Live badge if active */}
      {livePoints && (
        <div className="flex items-center gap-1.5 mb-3 text-xs">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "oklch(0.62 0.22 29)" }}
          />
          <span
            style={{ color: "oklch(0.68 0.18 155)" }}
            className="font-semibold"
          >
            Showing live fantasy points
          </span>
        </div>
      )}

      {/* Role Filter */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {(["All", "WK", "BAT", "AR", "BOWL"] as RoleFilter[]).map((r) => (
          <button
            key={r}
            type="button"
            data-ocid={`teambuilder.${r.toLowerCase()}.tab`}
            onClick={() => setRoleFilter(r)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              roleFilter === r
                ? "bg-primary text-primary-foreground"
                : "bg-accent/30 text-muted-foreground border border-border/50"
            }`}
          >
            {r === "All"
              ? "All"
              : `${r} (${roleCounts[r as PlayerRole]}/${ROLE_LIMITS[r as PlayerRole].max})`}
          </button>
        ))}
      </div>

      {/* Captain info */}
      {selected.size > 0 && (
        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Star size={12} className="text-primary" />
          <span>
            {captain ? (
              <>
                <span className="text-primary font-semibold">
                  C: {PLAYERS.find((p) => p.id === captain)?.name}
                </span>{" "}
                ·{" "}
              </>
            ) : (
              "Pick captain (2× points) · "
            )}
            {vice ? (
              <span className="text-yellow-500 font-semibold">
                VC: {PLAYERS.find((p) => p.id === vice)?.name}
              </span>
            ) : (
              "Pick vice-captain (1.5× points)"
            )}
          </span>
        </div>
      )}

      {/* Player List */}
      <div className="space-y-2">
        {filtered.map((player) => (
          <motion.div
            key={player.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <PlayerRow
              player={player}
              isSelected={selected.has(player.id)}
              isCaptain={captain === player.id}
              isVice={vice === player.id}
              onToggle={() => toggle(player)}
              onCaptain={() =>
                setCaptain(captain === player.id ? null : player.id)
              }
              onVice={() => setVice(vice === player.id ? null : player.id)}
              disabled={!canSelect(player)}
              currentPoints={livePoints?.[player.id] ?? player.fantasyPoints}
            />
          </motion.div>
        ))}
      </div>

      {/* Save Team Button */}
      <div className="fixed bottom-20 left-4 right-4 z-40">
        <Button
          data-ocid="teambuilder.save.button"
          onClick={handleSave}
          className="w-full font-bold bg-primary text-primary-foreground shadow-gold"
          size="lg"
        >
          {selected.size === MAX_PLAYERS ? (
            captain && vice ? (
              <>
                <Check size={16} className="mr-2" /> Save Team
              </>
            ) : (
              "Pick Captain & VC"
            )
          ) : (
            `Select ${MAX_PLAYERS - selected.size} more players`
          )}
        </Button>
      </div>
    </div>
  );
}
