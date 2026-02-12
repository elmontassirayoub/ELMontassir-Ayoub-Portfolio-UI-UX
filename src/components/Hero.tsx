import React, { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "50%"],
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 0.8, 0],
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const orbY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "100%"],
  );
  const textRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -5],
  );

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-4 md:px-8 overflow-hidden"
      style={{ perspective: "1000px" }}
    >
      {/* Parallax Gradient Orbs with Rotation */}
      <motion.div
        style={{ y: orbY }}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px]"
      ></motion.div>
      <motion.div
        style={{
          y: useTransform(
            scrollYProgress,
            [0, 1],
            ["0%", "-80%"],
          ),
        }}
        animate={{
          scale: [1, 1.3, 1],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-[120px]"
      ></motion.div>

      <motion.div
        style={{ y, opacity, scale, rotateX: textRotate }}
        className="max-w-[1400px] mx-auto w-full relative z-10 text-center pt-32 pb-20 px-4"
      >
        {/* Main Heading with Advanced Animations */}
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[60px] sm:text-[80px] md:text-[120px] lg:text-[160px] xl:text-[200px] font-black leading-none mb-6 tracking-tighter overflow-visible"
          style={{ padding: "0.2em 0" }}
        >
          <motion.span
            initial={{ opacity: 0, x: -100, rotateY: -90 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.05,
              transition: { duration: 0.3 },
            }}
            className="block bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent px-4"
            style={{
              display: "inline-block",
              willChange: "transform",
            }}
          >
            AYOUB
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 100, rotateY: 90 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{
              duration: 1,
              delay: 0.4,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.05,
              transition: { duration: 0.3 },
            }}
            className="block bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent px-4"
            style={{
              display: "inline-block",
              willChange: "transform",
            }}
          >
            EL MONTASSIR
          </motion.span>
        </motion.h1>

        {/* Subtitle with Gradient Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-12"
        >
          <motion.p
            animate={{
              backgroundPosition: [
                "0% 50%",
                "100% 50%",
                "0% 50%",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="text-xl md:text-2xl tracking-[0.15em] md:tracking-[0.3em] uppercase"
            style={{
              background:
                "linear-gradient(90deg, #fb923c, #ef4444, #f97316, #fb923c)",
              backgroundSize: "200% 200%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Senior UI/UX Designer
          </motion.p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg text-gray-400 max-w-2xl mx-auto mb-16 leading-relaxed"
        >
          Crafting beautiful, intuitive digital experiences that
          users love.
          <br />
          Specialized in web & mobile applications.
        </motion.p>

        {/* CTA with Magnetic Effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <MagneticButton
            onClick={() => scrollToSection("portfolio")}
            className="group px-10 py-5 bg-gradient-to-r from-orange-500 to-red-600 rounded-full text-sm uppercase tracking-wider hover:shadow-2xl hover:shadow-orange-500/50 transition-all inline-flex items-center gap-3 relative overflow-hidden"
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10">
              View Published Works
            </span>
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform relative z-10" />
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-gray-600 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-orange-400 rounded-full"
          ></motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}