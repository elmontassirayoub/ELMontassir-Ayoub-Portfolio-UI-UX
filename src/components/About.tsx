import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "motion/react";
import profileImage from "figma:asset/700ead69e8481369ffb2eeaf0621691b570076b4.png";
import { Languages } from "lucide-react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "20%"],
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.95, 1, 1.05],
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "-10%"],
  );

  return (
    <section
      ref={ref}
      id="about"
      className="py-20 md:py-32 px-4 md:px-8 relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left - Image */}
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, x: -100 }}
            animate={
              isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -100 }
            }
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <motion.div
              animate={
                isInView
                  ? {
                      scale: [1, 1.1, 1],
                      opacity: [0.2, 0.3, 0.2],
                    }
                  : {}
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 to-red-600/20 rounded-3xl blur-xl"
            ></motion.div>
            <motion.div
              style={{ scale: imageScale }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden"
            >
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E160C] via-transparent to-transparent"></div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div style={{ y: contentY }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <span className="text-sm uppercase tracking-[0.2em] text-orange-400">
                About Me
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 30 }
              }
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight"
            >
              Creating digital
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">
                experiences
              </span>
            </motion.h2>

            <div className="space-y-6 text-gray-400 text-lg leading-relaxed mb-12">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                I'm a Senior UI/UX Designer with 5+ years of
                experience creating beautiful, functional
                digital products. With a Bachelor's degree in
                Digital Designing, I specialize in user-centered
                design, helping businesses achieve their goals
                through thoughtful, data-driven solutions.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                My approach combines creative problem-solving
                with technical expertise, including front-end
                development knowledge. I work closely with
                clients and development teams to bring ideas to
                life, ensuring every pixel serves a purpose and
                is technically feasible.
              </motion.p>
            </div>

            {/* Languages Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
              className="mb-12 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <Languages className="w-5 h-5 text-orange-400" />
                <h3 className="text-xl font-bold text-white">
                  Languages
                </h3>
              </div>
              <div className="space-y-5">
                {/* Arabic - Native (100%) */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-semibold">Arabic</span>
                    <span className="text-sm text-gray-500">Native</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "100%" } : { width: 0 }}
                      transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full"
                    />
                  </div>
                </div>

                {/* English - C2 (95%) */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-semibold">English</span>
                    <span className="text-sm text-gray-500">C2</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "95%" } : { width: 0 }}
                      transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full"
                    />
                  </div>
                </div>

                {/* French - B2 (75%) */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-semibold">French</span>
                    <span className="text-sm text-gray-500">B2</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "75%" } : { width: 0 }}
                      transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full"
                    />
                  </div>
                </div>

                {/* German - B2 (75%) */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-semibold">German</span>
                    <span className="text-sm text-gray-500">B2</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "75%" } : { width: 0 }}
                      transition={{ duration: 1, delay: 1.3, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  5+
                </div>
                <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                  Years Experience
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  43+
                </div>
                <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                  Projects Done
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  20+
                </div>
                <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                  Happy Clients
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}