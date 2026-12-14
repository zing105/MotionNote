import { createContext, useContext, useEffect, useState } from "react";

export const ReduceMotionContext = createContext(false);

export function useReduced() {
  const forced = useContext(ReduceMotionContext);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced || forced;
}
