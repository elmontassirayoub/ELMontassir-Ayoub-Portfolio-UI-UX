import React from 'react';
import { motion } from 'motion/react';

export function FloatingShapes() {
  // Reduce shapes on mobile for better performance
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  
  const shapes = [
    { size: 400, left: '10%', top: '20%', delay: 0, duration: 20 },
    { size: 300, left: '80%', top: '60%', delay: 2, duration: 25 },
    { size: 500, left: '60%', top: '10%', delay: 4, duration: 30 },
    { size: 350, left: '20%', top: '70%', delay: 6, duration: 22 },
    { size: 250, left: '90%', top: '30%', delay: 3, duration: 28 },
  ];

  // Show fewer shapes on mobile
  const displayShapes = isMobile ? shapes.slice(0, 3) : shapes;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {displayShapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full blur-[100px]"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.left,
            top: shape.top,
            background: `radial-gradient(circle, ${
              index % 3 === 0
                ? 'rgba(251, 146, 60, 0.15)'
                : index % 3 === 1
                ? 'rgba(239, 68, 68, 0.15)'
                : 'rgba(249, 115, 22, 0.15)'
            }, transparent 70%)`,
            willChange: 'transform',
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 50, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}