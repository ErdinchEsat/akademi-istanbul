export interface CourseProgress {
  percent: number;
  completedLessonIds: string[];
}

const KEY = "app:progress:v1";

function readAll(): Record<string, CourseProgress> {
  try { 
    return JSON.parse(localStorage.getItem(KEY) || "{}"); 
  } catch { 
    return {}; 
  }
}

function writeAll(v: Record<string, CourseProgress>) {
  try { 
    localStorage.setItem(KEY, JSON.stringify(v)); 
  } catch {}
}

export function getProgress(courseId: string): CourseProgress {
  const db = readAll();
  return db[courseId] || { percent: 0, completedLessonIds: [] };
}

export function setProgress(courseId: string, next: CourseProgress) {
  const db = readAll(); 
  db[courseId] = next; 
  writeAll(db);
}

export function markLessonDone(courseId: string, lessonId: string) {
  const cur = getProgress(courseId);
  if (!cur.completedLessonIds.includes(lessonId)) {
    cur.completedLessonIds.push(lessonId);
  }
  setProgress(courseId, cur);
}

import { useEffect, useState } from "react";

export function useProgress(courseId: string) {
  const [p, setP] = useState(() => getProgress(courseId));
  
  useEffect(() => {
    const onStorage = (e: StorageEvent) => { 
      if (e.key === KEY) {
        setP(getProgress(courseId)); 
      }
    };
    window.addEventListener("storage", onStorage); 
    return () => window.removeEventListener("storage", onStorage);
  }, [courseId]);
  
  return { 
    ...p, 
    markLessonDone: (lessonId: string) => { 
      markLessonDone(courseId, lessonId); 
      setP(getProgress(courseId)); 
    } 
  };
}
