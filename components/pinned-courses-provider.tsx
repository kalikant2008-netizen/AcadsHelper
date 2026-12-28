"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "acads-helper:pinned-courses";

interface PinnedCoursesContextValue {
  pinnedCodes: string[];
  hydrated: boolean;
  isPinned: (courseCode: string) => boolean;
  togglePin: (courseCode: string) => void;
  unpin: (courseCode: string) => void;
}

const PinnedCoursesContext = createContext<PinnedCoursesContextValue | null>(
  null
);

function parseStoredCodes(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(
        parsed
          .filter((item): item is string => typeof item === "string")
          .map((code) => code.trim().toUpperCase())
          .filter(Boolean)
      )
    );
  } catch {
    return [];
  }
}

export function PinnedCoursesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [pinnedCodes, setPinnedCodes] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setPinnedCodes(parseStoredCodes(window.localStorage.getItem(STORAGE_KEY)));
    setHydrated(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setPinnedCodes(parseStoredCodes(event.newValue));
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const persist = useCallback((next: string[]) => {
    setPinnedCodes(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, []);

  const isPinned = useCallback(
    (courseCode: string) =>
      pinnedCodes.includes(courseCode.trim().toUpperCase()),
    [pinnedCodes]
  );

  const togglePin = useCallback(
    (courseCode: string) => {
      const normalized = courseCode.trim().toUpperCase();
      setPinnedCodes((prev) => {
        const next = prev.includes(normalized)
          ? prev.filter((code) => code !== normalized)
          : [...prev, normalized];
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota or private-mode errors
        }
        return next;
      });
    },
    []
  );

  const unpin = useCallback(
    (courseCode: string) => {
      const normalized = courseCode.trim().toUpperCase();
      persist(pinnedCodes.filter((code) => code !== normalized));
    },
    [pinnedCodes, persist]
  );

  const value = useMemo(
    () => ({ pinnedCodes, hydrated, isPinned, togglePin, unpin }),
    [pinnedCodes, hydrated, isPinned, togglePin, unpin]
  );

  return (
    <PinnedCoursesContext.Provider value={value}>
      {children}
    </PinnedCoursesContext.Provider>
  );
}

export function usePinnedCourses(): PinnedCoursesContextValue {
  const context = useContext(PinnedCoursesContext);
  if (!context) {
    throw new Error(
      "usePinnedCourses must be used inside a PinnedCoursesProvider"
    );
  }
  return context;
}
