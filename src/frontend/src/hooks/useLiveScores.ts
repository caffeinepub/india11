import { useEffect, useRef, useState } from "react";
import { PLAYERS } from "../data/mockData";

export interface LiveScoreState {
  livePoints: Record<string, number>;
  liveMatchScore: string;
  pointDeltas: Record<string, number>;
}

function formatScore(
  runs: number,
  wickets: number,
  totalBalls: number,
): string {
  const overs = Math.floor(totalBalls / 6);
  const balls = totalBalls % 6;
  return `${runs}/${wickets} (${overs}.${balls} ov)`;
}

export function useLiveScores({
  isActive,
}: { isActive: boolean }): LiveScoreState {
  const [livePoints, setLivePoints] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    for (const p of PLAYERS) {
      init[p.id] = p.fantasyPoints;
    }
    return init;
  });

  const [pointDeltas, setPointDeltas] = useState<Record<string, number>>({});
  const [liveMatchScore, setLiveMatchScore] = useState("287/6 (45.2 ov)");
  const scoreRef = useRef({ runs: 287, wickets: 6, balls: 272 });
  const deltaTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isActive) return;

    const pointsInterval = setInterval(() => {
      const playerIds = PLAYERS.map((p) => p.id);
      const count = Math.floor(Math.random() * 3) + 1;
      const chosen = [...playerIds]
        .sort(() => Math.random() - 0.5)
        .slice(0, count);

      const deltas: Record<string, number> = {};
      setLivePoints((prev) => {
        const next = { ...prev };
        for (const id of chosen) {
          const player = PLAYERS.find((p) => p.id === id);
          if (!player) continue;
          const isBowler = player.role === "BOWL";
          const isAR = player.role === "AR";
          const bump = isBowler
            ? Math.floor(Math.random() * 8) + 6
            : isAR
              ? Math.floor(Math.random() * 6) + 4
              : Math.floor(Math.random() * 5) + 2;
          next[id] = (prev[id] ?? 0) + bump;
          deltas[id] = bump;
        }
        return next;
      });

      setPointDeltas(deltas);
      if (deltaTimerRef.current) clearTimeout(deltaTimerRef.current);
      deltaTimerRef.current = setTimeout(() => setPointDeltas({}), 1800);
    }, 3000);

    const scoreInterval = setInterval(() => {
      scoreRef.current = (() => {
        const { runs, wickets, balls } = scoreRef.current;
        if (wickets >= 10 || balls >= 300) return { runs, wickets, balls };
        const runsScored =
          Math.random() < 0.08
            ? 6
            : Math.random() < 0.15
              ? 4
              : Math.floor(Math.random() * 3);
        const gotOut = Math.random() < 0.06;
        return {
          runs: runs + runsScored,
          wickets: gotOut ? Math.min(wickets + 1, 10) : wickets,
          balls: balls + 1,
        };
      })();
      setLiveMatchScore(
        formatScore(
          scoreRef.current.runs,
          scoreRef.current.wickets,
          scoreRef.current.balls,
        ),
      );
    }, 5000);

    return () => {
      clearInterval(pointsInterval);
      clearInterval(scoreInterval);
      if (deltaTimerRef.current) clearTimeout(deltaTimerRef.current);
    };
  }, [isActive]);

  return { livePoints, liveMatchScore, pointDeltas };
}
