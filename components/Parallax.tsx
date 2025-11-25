import React, { useRef, useEffect } from 'react';

interface ParallaxProps {
  speed?: number; // Positive = moves slower than scroll (lags), Negative = moves faster
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

const Parallax: React.FC<ParallaxProps> = ({ 
  speed = 0.1, 
  children, 
  className = "",
  disabled = false
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frameId: number;

    const handleScroll = () => {
      if (!ref.current) return;
      const scrolled = window.scrollY;
      const val = scrolled * speed;
      // translate3d forces hardware acceleration
      ref.current.style.transform = `translate3d(0, ${val}px, 0)`;
    };

    // Initial calculation
    handleScroll();

    const onScroll = () => {
      frameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [speed, disabled]);

  return (
    <div ref={ref} className={`${className} will-change-transform`}>
      {children}
    </div>
  );
};

export default Parallax;