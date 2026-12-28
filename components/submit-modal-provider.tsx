"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { SubmitModal } from "@/components/submit-modal";
import {
  fetchSearchDatasetOnce,
  getCachedSearchDataset,
} from "@/lib/search-client";
import type { Course, Professor } from "@/types/archive";

interface SubmitModalContextValue {
  openSubmitModal: () => void;
}

const SubmitModalContext = createContext<SubmitModalContextValue | null>(null);

export function SubmitModalProvider({
  children,
  courses: initialCourses = [],
  professors: initialProfessors = [],
}: {
  children: React.ReactNode;
  courses?: Course[];
  professors?: Professor[];
}) {
  const [open, setOpen] = useState(false);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [professors, setProfessors] = useState<Professor[]>(initialProfessors);

  useEffect(() => {
    if (!open || (courses.length > 0 && professors.length > 0)) return;

    const cached = getCachedSearchDataset();
    if (cached) {
      if (courses.length === 0) setCourses(cached.courses);
      if (professors.length === 0) setProfessors(cached.professors);
      return;
    }

    let cancelled = false;
    fetchSearchDatasetOnce()
      .then((dataset) => {
        if (cancelled) return;
        setCourses(dataset.courses);
        setProfessors(dataset.professors);
      })
      .catch(() => {
        // Leave empty gracefully; modal shows a clean state.
      });

    return () => {
      cancelled = true;
    };
  }, [open, courses.length, professors.length]);

  const openSubmitModal = useCallback(() => setOpen(true), []);
  const closeSubmitModal = useCallback(() => setOpen(false), []);

  return (
    <SubmitModalContext.Provider value={{ openSubmitModal }}>
      {children}
      <SubmitModal
        open={open}
        onClose={closeSubmitModal}
        courses={courses}
        professors={professors}
      />
    </SubmitModalContext.Provider>
  );
}

export function useSubmitModal(): SubmitModalContextValue {
  const context = useContext(SubmitModalContext);
  if (!context) {
    throw new Error("useSubmitModal must be used inside SubmitModalProvider");
  }
  return context;
}
