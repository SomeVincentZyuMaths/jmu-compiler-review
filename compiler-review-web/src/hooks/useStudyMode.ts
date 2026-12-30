import { useState } from 'react';

export type StudyMode = 'novice' | 'exam' | 'oneliner';

const STORAGE_KEY = 'compiler_study_mode_v1';

export function useStudyMode() {
  const [studyMode, setStudyModeState] = useState<StudyMode>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'novice' || saved === 'exam' || saved === 'oneliner') return saved;
    } catch {
      // ignore
    }
    return 'exam';
  });

  const setStudyMode = (m: StudyMode) => {
    setStudyModeState(m);
    try {
      window.localStorage.setItem(STORAGE_KEY, m);
    } catch {
      // ignore
    }
  };

  return { studyMode, setStudyMode };
}
