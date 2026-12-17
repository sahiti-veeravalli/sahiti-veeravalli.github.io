import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { soundEngine } from "@/lib/soundEngine";

type SoundContextValue = {
  soundEnabled: boolean;
  audioUnlocked: boolean;
  toggleSound: () => Promise<void>;
  unlockAudio: (playWelcome?: boolean) => Promise<void>;
};

const SoundContext = createContext<SoundContextValue>({
  soundEnabled: true,
  audioUnlocked: false,
  toggleSound: async () => {},
  unlockAudio: async () => {},
});

export const useSound = () => useContext(SoundContext);

export const SoundProvider = ({ children }: { children: React.ReactNode }) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sv:sound");
      return saved !== "off";
    }
    return true;
  });
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
    localStorage.setItem("sv:sound", soundEnabled ? "on" : "off");
  }, [soundEnabled]);

  const unlockAudio = useCallback(async (playWelcome = false) => {
    const ok = await soundEngine.unlock(playWelcome);
    if (ok) setAudioUnlocked(true);
  }, []);

  // Automatically unlock Web Audio on first user interaction anywhere on the page
  useEffect(() => {
    if (audioUnlocked) return;
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    const onFirstGesture = () => {
      void unlockAudio(false);
    };
    events.forEach((ev) => window.addEventListener(ev, onFirstGesture, { capture: true, passive: true }));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, onFirstGesture, { capture: true }));
    };
  }, [audioUnlocked, unlockAudio]);

  const toggleSound = useCallback(async () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
    if (next) {
      const ok = await soundEngine.unlock(false);
      if (ok) {
        setAudioUnlocked(true);
        soundEngine.playIntroChord();
      }
    }
  }, [soundEnabled]);

  return (
    <SoundContext.Provider value={{ soundEnabled, audioUnlocked, toggleSound, unlockAudio }}>
      {children}
    </SoundContext.Provider>
  );
};
