import React, { useRef, useEffect, useState } from 'react';

type AnimationType = 'fade-up' | 'zoom-in' | 'rotate-x' | 'slide-left' | 'slide-right' | 'blur-in';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  delay?: number; // delay in seconds
  animation?: AnimationType;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  className = "", 
  threshold = 0.1,
  delay = 0,
  animation = 'fade-up'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  const style = {
    transitionDelay: `${delay}s`,
  };

  const getAnimationClass = () => {
    switch (animation) {
      case 'zoom-in':
        return isVisible 
          ? 'opacity-100 scale-100' 
          : 'opacity-0 scale-90';
      case 'rotate-x':
        // 3D Flip effect - requires perspective on parent or self
        return isVisible 
          ? 'opacity-100 [transform:perspective(1000px)_rotateX(0deg)_translateY(0)]' 
          : 'opacity-0 [transform:perspective(1000px)_rotateX(45deg)_translateY(20px)]';
      case 'slide-left':
        return isVisible 
          ? 'opacity-100 translate-x-0' 
          : 'opacity-0 -translate-x-20';
      case 'slide-right':
        return isVisible 
          ? 'opacity-100 translate-x-0' 
          : 'opacity-0 translate-x-20';
      case 'blur-in':
        return isVisible 
          ? 'opacity-100 blur-0 scale-100' 
          : 'opacity-0 blur-xl scale-110';
      case 'fade-up':
      default:
        return isVisible 
          ? 'opacity-100 translate-y-0 filter-none' 
          : 'opacity-0 translate-y-20 blur-sm';
    }
  };

  return (
    <div
      ref={ref}
      style={style}
      className={`transition-all duration-1000 cubic-bezier(0.17, 0.55, 0.55, 1) transform will-change-transform ${getAnimationClass()} ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;