import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      const isLink = target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button');
      setIsHovering(!!isLink);
    };

    window.addEventListener("mousemove", mouseMove);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  return (
    <>
      {/* Main Dot */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full mix-blend-difference pointer-events-none z-[9999]"
        style={{ position: 'fixed' }} // Force fixed
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isHovering ? 1.5 : 1,
          opacity: 1 // Always visible when mounted
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      
      {/* Following Ring */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-cyan-400 rounded-full pointer-events-none z-[9998] opacity-50"
        style={{ position: 'fixed' }} // Force fixed
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? "#a855f7" : "#2dd4bf",
          opacity: 0.5
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20, delay: 0.05 }}
      />
    </>
  );
}
