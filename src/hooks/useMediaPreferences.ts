import { useState, useEffect } from 'react';

interface NetworkInfo {
  saveData?: boolean;
  effectiveType?: string;
}

export interface MediaPreferences {
  reducedMotion: boolean;
  saveData: boolean;
  isMobile: boolean;
  disablePinnedMotion: boolean;
}

export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = useState<MediaPreferences>(() => {
    if (typeof window === 'undefined') {
      return {
        reducedMotion: false,
        saveData: false,
        isMobile: false,
        disablePinnedMotion: false,
      };
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navConn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    const saveData = Boolean(navConn?.saveData);
    const isMobile = window.innerWidth < 768;

    return {
      reducedMotion,
      saveData,
      isMobile,
      disablePinnedMotion: reducedMotion || saveData,
    };
  });

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileMq = window.matchMedia('(max-width: 767px)');

    const update = () => {
      const reducedMotion = motionMq.matches;
      const navConn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
      const saveData = Boolean(navConn?.saveData);
      const isMobile = mobileMq.matches;
      setPrefs({
        reducedMotion,
        saveData,
        isMobile,
        disablePinnedMotion: reducedMotion || saveData,
      });
    };

    motionMq.addEventListener('change', update);
    mobileMq.addEventListener('change', update);
    return () => {
      motionMq.removeEventListener('change', update);
      mobileMq.removeEventListener('change', update);
    };
  }, []);

  return prefs;
}
