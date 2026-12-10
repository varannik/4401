'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useTransform, useScroll } from 'framer-motion';
import { tv } from 'tailwind-variants';

const paraWindow = tv({
  base: 'will-change-transform',
});

function ParallaxWindow({
  children,
  className,
  offset = 50,
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const { scrollY } = useScroll();

  // State to store the top offset of the component
  const [top, setTop] = useState(0);

  const updatePosition = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setTop(rect.top + window.scrollY);
    }
  };

  // Effect to update the position when the component or window resizes
  useEffect(() => {
    const handleResize = () => {
      // Cancel the previous frame to avoid stacking requests
      cancelAnimationFrame(frame.current);

      // Schedule a new frame
      frame.current = requestAnimationFrame(updatePosition);
    };

    handleResize(); // Initial update on mount

    // Listen for resize and scroll events
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize);
      cancelAnimationFrame(frame.current); // Clean up on component unmount
    };
  }, []);

  // Calculating the y transform based on the scroll position
  const y = useTransform(scrollY, [top, top + 1000], [0, offset]);

  return (
    <motion.div
      className={paraWindow({ className })}
      ref={ref}
      style={{
        y,
      }}
    >
      {children}
    </motion.div>
  );
}

export default ParallaxWindow;
