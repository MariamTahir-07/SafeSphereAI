'use client';

import { useState, useEffect, useCallback } from 'react';

export interface Child {
  id: string;
  name: string;
  age: number;
  level: number;
  xp: number;
  missions: number;
  badges: string[];
  status: 'on-track' | 'needs-attention';
}

const STORAGE_KEY = 'safesphere-parent-children';

const DEFAULT_CHILDREN: Child[] = [
  {
    id: 'demo-1',
    name: 'Alex',
    age: 14,
    level: 3,
    xp: 250,
    missions: 2,
    badges: ['detective-work', 'scam-spotter'],
    status: 'on-track',
  },
  {
    id: 'demo-2',
    name: 'Sam',
    age: 11,
    level: 1,
    xp: 50,
    missions: 0,
    badges: [],
    status: 'needs-attention',
  },
];

export function useParentData() {
  const [children, setChildren] = useState<Child[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setChildren(JSON.parse(raw));
      } else {
        setChildren(DEFAULT_CHILDREN);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CHILDREN));
      }
    } catch {
      setChildren(DEFAULT_CHILDREN);
    }
    setLoaded(true);
  }, []);

  const persist = useCallback((next: Child[]) => {
    setChildren(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const addChild = useCallback(
    (name: string, age: number) => {
      const newChild: Child = {
        id: `child-${Date.now()}`,
        name,
        age,
        level: 1,
        xp: 0,
        missions: 0,
        badges: [],
        status: 'on-track',
      };
      persist([...children, newChild]);
    },
    [children, persist]
  );

  const updateChild = useCallback(
    (id: string, updates: Partial<Child>) => {
      persist(
        children.map((c) => (c.id === id ? { ...c, ...updates } : c))
      );
    },
    [children, persist]
  );

  const deleteChild = useCallback(
    (id: string) => {
      persist(children.filter((c) => c.id !== id));
    },
    [children, persist]
  );

  return { children, loaded, addChild, updateChild, deleteChild };
}
