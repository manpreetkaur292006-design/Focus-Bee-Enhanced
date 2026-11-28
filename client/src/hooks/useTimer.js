import { useCallback, useEffect, useRef, useState } from "react";

// Pomodoro timer. Uses real timestamps, so it stays correct even if the tab is throttled.
export function useTimer({ focusMinutes, breakMinutes, onFocusDone, onBreakDone, onGiveUp }) {
  const focusTotal = focusMinutes * 60;
  const breakTotal = breakMinutes * 60;

  const [mode, setMode] = useState("focus");
  const [left, setLeft] = useState(focusTotal);
  const [running, setRunning] = useState(false);
  const [began, setBegan] = useState(false); // true from the first Start until the session ends
  const [distractions, setDistractions] = useState(0);

  // Refs hold the latest values for the interval callback.
  const endAt = useRef(0);
  const modeRef = useRef(mode);
  const distRef = useRef(0);
  const totals = useRef({ focusTotal, breakTotal });
  const callbacks = useRef({});

  modeRef.current = mode;
  totals.current = { focusTotal, breakTotal };
  callbacks.current = { onFocusDone, onBreakDone, onGiveUp };

  const total = mode === "focus" ? focusTotal : breakTotal;
  const elapsed = began ? Math.max(0, total - left) : 0;

  // Until the user presses Start, the clock always follows the settings.
  useEffect(() => {
    if (!began) setLeft(total);
  }, [began, total]);

  const resetDistractions = () => {
    distRef.current = 0;
    setDistractions(0);
  };

  const finishPhase = useCallback(() => {
    if (modeRef.current === "focus") {
      callbacks.current.onFocusDone({
        focusSeconds: totals.current.focusTotal,
        distractions: distRef.current,
      });
      distRef.current = 0;
      setDistractions(0);
      setMode("break");
      setLeft(totals.current.breakTotal);
    } else {
      callbacks.current.onBreakDone({ breakSeconds: totals.current.breakTotal });
      setMode("focus");
      setLeft(totals.current.focusTotal);
    }
  }, []);

  useEffect(() => {
    if (!running) return undefined;

    endAt.current = Date.now() + left * 1000;
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) {
        clearInterval(id);
        finishPhase();
      }
    }, 250);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, mode]);

  const addDistraction = useCallback(() => {
    if (modeRef.current !== "focus") return;
    distRef.current += 1;
    setDistractions(distRef.current);
  }, []);

  // Switching to another tab while focusing counts as a distraction.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && running && modeRef.current === "focus") addDistraction();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [running, addDistraction]);

  const start = () => {
    setBegan(true);
    setRunning(true);
  };
  const pause = () => setRunning(false);

  // Ending a focus session early saves it as "broken" (a bee loses its way).
  const giveUp = () => {
    if (modeRef.current === "focus" && elapsed >= 60) {
      callbacks.current.onGiveUp({ focusSeconds: elapsed, distractions: distRef.current });
    }
    setRunning(false);
    setBegan(false);
    setMode("focus");
    setLeft(focusTotal);
    resetDistractions();
  };

  return {
    mode, left, total, elapsed, running, distractions,
    started: began,
    start, pause, giveUp, addDistraction,
  };
}