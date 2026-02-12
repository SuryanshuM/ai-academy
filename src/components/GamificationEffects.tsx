"use client";

import { useEffect, useCallback } from "react";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import { useProgress } from "@/context/ProgressContext";
import { BADGES, getLevelInfo } from "@/lib/gamification";

export function useBadgeToast() {
  const showBadge = useCallback((badgeId: string) => {
    const badge = BADGES.find((b) => b.id === badgeId);
    if (!badge) return;
    toast.success(`🏆 Badge Unlocked: ${badge.name}!`, {
      description: badge.description,
      duration: 5000,
    });
  }, []);

  return showBadge;
}

export function useLevelUpEffect() {
  const { progress, leveledUp, setLeveledUp } = useProgress();

  useEffect(() => {
    if (leveledUp) {
      const levelInfo = getLevelInfo(progress.level);
      toast.success(`🎉 Level Up! You're now ${levelInfo.name}!`, {
        description: `You've reached Level ${progress.level}`,
        duration: 6000,
      });

      // Fire confetti
      const duration = 2000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();
      setLeveledUp(false);
    }
  }, [leveledUp, progress.level, setLeveledUp]);
}

export function fireCompletionConfetti() {
  const count = 200;
  const defaults = {
    origin: { y: 0.7 },
    zIndex: 9999,
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, { spread: 26, startVelocity: 55 });
  fire(0.2, { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  fire(0.1, { spread: 120, startVelocity: 45 });
}
