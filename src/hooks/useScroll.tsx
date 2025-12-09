import { useEffect, useState } from "react";

export default function useScroll(threshold: number = 10) {
  const [scrollDir, setScrolldir] = useState<"up" | "down">("up");
  const [atTop, setAttop] = useState(true);
  useEffect(() => {
    let YLast = window.scrollY;
    const onScroll = () => {
      const YCurrent = window.scrollY;
      const diff = YCurrent - YLast;
      setAttop(YCurrent < 10);
      if (Math.abs(diff) < threshold) return;
      setScrolldir(diff > 0 ? "down" : "up");
      YLast = YCurrent;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return { scrollDir, atTop };
}
