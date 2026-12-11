'use client';

import { useState, useEffect, useCallback } from 'react';

export interface ProgressData {
  level: number;
  totalXP: number;
  missionsCompleted: string[];
  badges: string[];
  quizBestScore: number;
}

const DEFAULT_DATA: ProgressData = {
  level: 1,
  totalXP: 0,
  missionsCompleted: [],
  badges: [],
  quizBestScore: 0,
};

const STORAGE_KEY = 'safesphere-progress';

function xpToLevel(xp: number): number {
  return Math.floor(xp / 100) + 1;
}

export function useProgress() {
  const [data, setData] = useState<ProgressData>(DEFAULT_DATA);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setData({ ...DEFAULT_DATA, ...JSON.parse(raw) });
      }
    } catch {
      // ignore
    }
    setLoaded(true);
  }, []);

  const save = useCallback((newData: ProgressData) => {
    setData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch {
      // ignore
    }
  }, []);

  const addXP = useCallback(
    (xp: number) => {
      setData((prev) => {
        const newTotal = prev.totalXP + xp;
        const newLevel = xpToLevel(newTotal);
        const updated: ProgressData = {
          ...prev,
          totalXP: newTotal,
          level: newLevel,
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
    },
    []
  );

  const completeMission = useCallback(
    (missionId: string, xp: number) => {
      setData((prev) => {
        if (prev.missionsCompleted.includes(missionId)) return prev;
        const newTotal = prev.totalXP + xp;
        const newLevel = xpToLevel(newTotal);
        const newBadges = [...prev.badges];
        if (!newBadges.includes(`mission-${missionId}`)) {
          newBadges.push(`mission-${missionId}`);
        }
        const updated: ProgressData = {
          ...prev,
          totalXP: newTotal,
          level: newLevel,
          missionsCompleted: [...prev.missionsCompleted, missionId],
          badges: newBadges,
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
    },
    []
  );

  const setQuizScore = useCallback(
    (score: number, xp: number) => {
      setData((prev) => {
        const newBest = Math.max(prev.quizBestScore, score);
        const newTotal = prev.totalXP + xp;
        const newLevel = xpToLevel(newTotal);
        const newBadges = [...prev.badges];
        if (newBest >= 80 && !newBadges.includes('quiz-master')) {
          newBadges.push('quiz-master');
        }
        if (newBest >= 100 && !newBadges.includes('quiz-perfect')) {
          newBadges.push('quiz-perfect');
        }
        const updated: ProgressData = {
          ...prev,
          totalXP: newTotal,
          level: newLevel,
          quizBestScore: newBest,
          badges: newBadges,
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
    },
    []
  );

  const reset = useCallback(() => {
    save(DEFAULT_DATA);
  }, [save]);

  return { data, loaded, addXP, completeMission, setQuizScore, reset, save };
}
