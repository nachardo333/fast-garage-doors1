import { useEffect, useState, useCallback } from "react";

/**
 * useScrollScrub
 *
 * Mapea el scroll del usuario al currentTime de un <video> sin reproducirlo.
 *
 * @param {React.RefObject} videoRef    ref del elemento <video>
 * @param {React.RefObject} sectionRef  ref del contenedor con height: 300vh
 * @returns {{ progress: number }}      valor 0–1 que representa cuánto se scrolleó
 */
export function useScrollScrub(videoRef, sectionRef) {
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const video   = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const { top, height } = section.getBoundingClientRect();
    const viewH = window.innerHeight;

    // scrollable = recorrido total disponible dentro del contenedor sticky
    const scrollable = height - viewH;
    // scrolled = cuántos px ya pasaron por encima del viewport
    const scrolled = -top;

    const p = Math.min(Math.max(scrolled / scrollable, 0), 1);
    setProgress(p);

    // Scrub: asignar currentTime directamente, sin llamar a .play()
    if (video.readyState >= 1 && video.duration) {
      video.currentTime = p * video.duration;
    }
  }, [videoRef, sectionRef]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // estado inicial al montar
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return { progress };
}