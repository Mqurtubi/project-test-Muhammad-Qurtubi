import { useEffect, useState } from "react";

export default function useParallax(speed = 0.4) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handlerScroll = () => {
      setOffset(window.scrollY * speed);
    };
    window.addEventListener("scroll", handlerScroll);
    return () => window.removeEventListener("scroll", handlerScroll);
  }, [speed]);

  return offset;
}
