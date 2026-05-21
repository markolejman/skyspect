"use client";

import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { ReactNode, useEffect, useState } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  animateOnMount?: boolean;
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  animateOnMount = false,
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.05,
    rootMargin: "50px",
    triggerOnce: true,
  });
  
  const [hasMounted, setHasMounted] = useState(false);
  const [fallbackVisible, setFallbackVisible] = useState(false);
  
  useEffect(() => {
    const mountTimer = setTimeout(() => {
      setHasMounted(true);
    }, 50 + delay);
    
    const fallbackTimer = setTimeout(() => {
      setFallbackVisible(true);
    }, 1000 + delay);
    
    return () => {
      clearTimeout(mountTimer);
      clearTimeout(fallbackTimer);
    };
  }, [delay]);

  const shouldShow = animateOnMount ? hasMounted : (isVisible || fallbackVisible);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        shouldShow
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8",
        className
      )}
      style={{
        transitionDelay: animateOnMount ? "0ms" : `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
