import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Palette,
  Smartphone,
  Code2,
  BarChart3,
  Sparkles,
  Globe,
} from "lucide-react";

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  const services = [
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Beautiful, intuitive interfaces that users love to interact with.",
    },
    {
      icon: Sparkles,
      title: "Branding",
      description:
        "Logo creation, color palettes, typography systems, and complete brand identity design.",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description:
        "Native iOS and Android experiences optimized for every device.",
    },
    {
      icon: Code2,
      title: "Web Design",
      description:
        "Responsive websites that work flawlessly across all platforms.",
    },
    {
      icon: Globe,
      title: "Web Development",
      description:
        "Translating designs into real web applications using React and TypeScript.",
    },
    {
      icon: BarChart3,
      title: "Strategy",
      description:
        "Data-driven design decisions that drive business results.",
    },
  ];

  return (
    <section
      ref={ref}
      id="services"
      className="py-20 md:py-32 px-4 md:px-8 relative"
    >
      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={
            isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 50 }
          }
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              isInView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.6 }}
            className="text-sm uppercase tracking-[0.2em] text-orange-400 mb-6 block"
          >
            What I Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={
              isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 30 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
          >
            Services
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, rotateX: 0 }
                  : { opacity: 0, y: 50, rotateX: -15 }
              }
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              whileHover={{
                y: -10,
                scale: 1.05,
                transition: { duration: 0.3 },
              }}
              className="group relative p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-orange-500/50 transition-all"
            >
              <div className="mb-6">
                <motion.div
                  whileHover={{
                    rotate: [0, -10, 10, -10, 0],
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center"
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}