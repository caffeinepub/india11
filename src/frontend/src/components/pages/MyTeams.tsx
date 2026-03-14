import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Trophy, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PLAYERS, SAVED_TEAMS } from "../../data/mockData";
import type { Page } from "../BottomNav";

interface MyTeamsProps {
  onNavigate: (page: Page) => void;
}

export function MyTeams({ onNavigate }: MyTeamsProps) {
  const [teams, setTeams] = useState(SAVED_TEAMS);

  const deleteTeam = (id: string) => {
    setTeams((prev) => prev.filter((t) => t.id !== id));
  };

  const getPlayer = (pid: string) => PLAYERS.find((p) => p.id === pid);
  const roleBadgeColor = (role: string) => {
    if (role === "WK") return "player-wk";
    if (role === "BAT") return "player-bat";
    if (role === "AR") return "player-ar";
    return "player-bowl";
  };

  return (
    <div className="pb-24 px-4">
      <div className="pt-4 mb-4 flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-xl">My Teams</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {teams.length} teams created
          </p>
        </div>
        <Button
          size="sm"
          data-ocid="myteams.create.button"
          className="bg-primary text-primary-foreground font-semibold"
          onClick={() => onNavigate("teambuilder")}
        >
          <Plus size={14} className="mr-1" /> New Team
        </Button>
      </div>

      <AnimatePresence>
        {teams.length === 0 ? (
          <motion.div
            data-ocid="myteams.empty_state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <p className="text-5xl mb-4">🏏</p>
            <h3 className="font-display font-bold text-lg mb-2">
              No teams yet
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Create your first fantasy team and start winning!
            </p>
            <Button
              data-ocid="myteams.create_first.button"
              className="bg-primary text-primary-foreground font-semibold"
              onClick={() => onNavigate("teambuilder")}
            >
              Create Team
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {teams.map((team, i) => {
              const captainPlayer = getPlayer(team.captain);
              const vcPlayer = getPlayer(team.viceCaptain);
              const roleSummary = team.players.reduce(
                (acc, pid) => {
                  const p = getPlayer(pid);
                  if (p) acc[p.role] = (acc[p.role] || 0) + 1;
                  return acc;
                },
                {} as Record<string, number>,
              );

              return (
                <motion.div
                  key={team.id}
                  data-ocid={`myteams.item.${i + 1}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card rounded-2xl p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display font-bold text-base">
                        {team.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        IND vs PAK · {team.createdAt}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-ocid={`myteams.delete.button.${i + 1}`}
                      onClick={() => deleteTeam(team.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors p-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {/* Captain / VC */}
                  <div className="flex gap-3 mb-3">
                    {captainPlayer && (
                      <div className="flex items-center gap-1.5 bg-primary/10 rounded-lg px-2 py-1 border border-primary/25">
                        <span className="text-[10px] font-black text-primary">
                          C
                        </span>
                        <p className="text-xs font-semibold">
                          {captainPlayer.name}
                        </p>
                      </div>
                    )}
                    {vcPlayer && (
                      <div className="flex items-center gap-1.5 bg-yellow-500/10 rounded-lg px-2 py-1 border border-yellow-500/25">
                        <span className="text-[10px] font-black text-yellow-500">
                          VC
                        </span>
                        <p className="text-xs font-semibold">{vcPlayer.name}</p>
                      </div>
                    )}
                  </div>

                  {/* Role breakdown */}
                  <div className="flex gap-2 mb-3">
                    {Object.entries(roleSummary).map(([role, count]) => (
                      <Badge
                        key={role}
                        variant="outline"
                        className={`text-[9px] px-1.5 border-current ${roleBadgeColor(role)}`}
                      >
                        {role} ×{count}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users size={12} />
                      <span>
                        {team.players.length} players · {team.totalCredits}cr
                        used
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-primary">
                      <Trophy size={12} />
                      <span>{team.contestsJoined} contests</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
