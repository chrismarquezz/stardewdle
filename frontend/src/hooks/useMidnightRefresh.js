import { useEffect, useRef } from "react";
import { utcDateString } from "../utils/dateUtils.js";

export function ensureCurrentDay(openedOn) {
  if (utcDateString() === openedOn) return true;
  console.log("Midnight UTC passed, reloading...");
  window.location.reload();
  return false;
}

export function watchForDayChange(openedOn) {
  let reloading = false;
  const checkDay = () => {
    if (!reloading && !ensureCurrentDay(openedOn)) {
      reloading = true;
    }
  };

  checkDay();
  const interval = setInterval(checkDay, 1000);
  document.addEventListener("visibilitychange", checkDay, true);
  window.addEventListener("pageshow", checkDay);
  window.addEventListener("focus", checkDay);

  return () => {
    clearInterval(interval);
    document.removeEventListener("visibilitychange", checkDay, true);
    window.removeEventListener("pageshow", checkDay);
    window.removeEventListener("focus", checkDay);
  };
}

// Keep the entire app, including the landing page, bound to its initial UTC day.
export function useMidnightRefresh() {
  const openedOn = useRef(utcDateString()).current;

  useEffect(() => {
    return watchForDayChange(openedOn);
  }, [openedOn]);

  return utcDateString() === openedOn;
}
