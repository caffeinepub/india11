import { Crown, Medal } from "lucide-react";
import { motion } from "motion/react";
import { LEADERBOARD } from "../../data/mockData";

export function Leaderboard() {
  return (
    <div className="pb-24 px-4">
      <div className="pt-4 mb-4">
        <h1 className="font-display font-bold text-xl">Leaderboard</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          IND vs PAK · Mega Contest
        </p>
      </div>

      {/* Top 3 podium */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-end justify-center gap-3 mb-6 px-2"
      >
        {/* 2nd place */}
        <div className="flex flex-col items-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm mb-1"
            style={{
              background: "oklch(0.22 0.028 265)",
              border: "2px solid oklch(0.60 0.04 260)",
            }}
          >
            {LEADERBOARD[1].avatar}
          </div>
          <div className="bg-card/80 rounded-t-xl rounded-b-none px-3 py-2 text-center border border-border/50 w-24 h-20">
            <p className="text-[9px] text-muted-foreground">2nd</p>
            <p className="text-xs font-bold truncate">{LEADERBOARD[1].name}</p>
            <p className="text-[10px] text-muted-foreground">
              {LEADERBOARD[1].points}pts
            </p>
            <p
              className="text-[10px] font-semibold"
              style={{ color: "oklch(0.60 0.04 260)" }}
            >
              {LEADERBOARD[1].prize}
            </p>
          </div>
        </div>
        {/* 1st place */}
        <div className="flex flex-col items-center">
          <Crown size={20} className="text-primary mb-1" />
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center font-bold mb-1"
            style={{
              background: "oklch(0.78 0.17 68 / 0.15)",
              border: "2px solid oklch(0.78 0.17 68)",
            }}
          >
            {LEADERBOARD[0].avatar}
          </div>
          <div
            className="rounded-t-xl rounded-b-none px-3 py-2 text-center border border-primary/30 w-24 h-24"
            style={{ background: "oklch(0.78 0.17 68 / 0.08)" }}
          >
            <p className="text-[9px] text-primary font-bold">1st</p>
            <p className="text-xs font-bold truncate">{LEADERBOARD[0].name}</p>
            <p className="text-[10px] text-muted-foreground">
              {LEADERBOARD[0].points}pts
            </p>
            <p className="text-[10px] font-bold text-primary">
              {LEADERBOARD[0].prize}
            </p>
          </div>
        </div>
        {/* 3rd place */}
        <div className="flex flex-col items-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm mb-1"
            style={{
              background: "oklch(0.22 0.028 265)",
              border: "2px solid oklch(0.65 0.15 45)",
            }}
          >
            {LEADERBOARD[2].avatar}
          </div>
          <div className="bg-card/80 rounded-t-xl rounded-b-none px-3 py-2 text-center border border-border/50 w-24 h-16">
            <p className="text-[9px] text-muted-foreground">3rd</p>
            <p className="text-xs font-bold truncate">{LEADERBOARD[2].name}</p>
            <p className="text-[10px] text-muted-foreground">
              {LEADERBOARD[2].points}pts
            </p>
            <p
              className="text-[10px] font-semibold"
              style={{ color: "oklch(0.65 0.15 45)" }}
            >
              {LEADERBOARD[2].prize}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Full Rankings */}
      <div className="space-y-2">
        {LEADERBOARD.map((entry, i) => (
          <motion.div
            key={entry.rank}
            data-ocid={`leaderboard.item.${i + 1}`}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-xl p-3 border flex items-center gap-3 ${
              (entry as any).isUser
                ? "border-primary/40 bg-primary/8"
                : "border-border/40 bg-card/60"
            }`}
          >
            <div className="w-8 text-center">
              {entry.rank <= 3 ? (
                <Medal
                  size={16}
                  className={
                    entry.rank === 1
                      ? "text-primary mx-auto"
                      : entry.rank === 2
                        ? "mx-auto"
                        : "mx-auto"
                  }
                  style={{
                    color:
                      entry.rank === 1
                        ? "oklch(0.78 0.17 68)"
                        : entry.rank === 2
                          ? "oklch(0.60 0.04 260)"
                          : "oklch(0.65 0.15 45)",
                  }}
                />
              ) : (
                <span className="text-xs font-bold text-muted-foreground">
                  {entry.rank}
                </span>
              )}
            </div>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{ background: "oklch(0.22 0.028 265)" }}
            >
              {entry.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className={`font-semibold text-sm ${
                  (entry as any).isUser ? "text-primary" : ""
                }`}
              >
                {entry.name} {(entry as any).isUser && "(You)"}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                {entry.team}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold">{entry.points}</p>
              <p
                className="text-[10px] font-semibold"
                style={{ color: "oklch(0.68 0.18 155)" }}
              >
                {entry.prize}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
