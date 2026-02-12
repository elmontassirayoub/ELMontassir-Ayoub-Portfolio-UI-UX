import React, { useEffect, useRef } from 'react';

export function Stars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollY = useRef(0);
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = document.documentElement.scrollHeight;

    // Reduce particle count on mobile for better performance
    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 150 : 250;

    const stars: { x: number; y: number; radius: number; opacity: number; speed: number; initialY: number; parallaxSpeed: number }[] = [];

    // Create stars with parallax layers
    for (let i = 0; i < starCount; i++) {
      const parallaxSpeed = Math.random() * 0.3 + 0.1;
      const y = Math.random() * canvas.height;
      stars.push({
        x: Math.random() * canvas.width,
        y: y,
        initialY: y,
        radius: Math.random() * 2,
        opacity: Math.random() * 0.6 + 0.2,
        speed: Math.random() * 0.03,
        parallaxSpeed: parallaxSpeed,
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      
      // Use fillRect instead of clearRect for better performance
      ctx.fillStyle = '#3E160C';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        // Apply parallax effect based on scroll
        const parallaxY = star.initialY + (scrollY.current * star.parallaxSpeed);
        
        ctx.beginPath();
        ctx.arc(star.x, parallaxY % canvas.height, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        // Twinkle effect
        star.opacity += (Math.random() - 0.5) * star.speed;
        star.opacity = Math.max(0.1, Math.min(0.9, star.opacity));
      });

      animationFrameId.current = requestAnimationFrame(animate);
    }

    animate();

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          scrollY.current = window.scrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6, willChange: 'transform' }}
    />
  );
}