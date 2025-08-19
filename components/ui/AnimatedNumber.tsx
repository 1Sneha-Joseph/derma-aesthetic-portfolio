
import React, { useState, useEffect, useRef } from 'react';

interface AnimatedNumberProps {
  target: number;
  duration?: number; // milliseconds
  className?: string;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ target, duration = 2000, className }) => {
  const [currentNumber, setCurrentNumber] = useState(0);
  const numberRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (numberRef.current) {
      observer.observe(numberRef.current);
    }

    return () => {
      if (numberRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(numberRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCurrentNumber(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCurrentNumber(target); // Ensure it ends exactly on target
      }
    };
    requestAnimationFrame(step);
  }, [target, duration, isVisible]);

  return <span ref={numberRef} className={className}>{currentNumber.toLocaleString()}</span>;
};

export default AnimatedNumber;
