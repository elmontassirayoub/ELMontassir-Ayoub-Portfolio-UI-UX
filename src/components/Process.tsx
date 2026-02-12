import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, Lightbulb, Pencil, Rocket } from 'lucide-react';

export function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Research',
      description: 'Understanding users, business goals, and market landscape.',
    },
    {
      number: '02',
      icon: Lightbulb,
      title: 'Ideate',
      description: 'Brainstorming solutions and exploring creative possibilities.',
    },
    {
      number: '03',
      icon: Pencil,
      title: 'Design',
      description: 'Creating wireframes, prototypes, and high-fidelity designs.',
    },
    {
      number: '04',
      icon: Rocket,
      title: 'Launch',
      description: 'Testing, refining, and delivering the final product.',
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6 }}
            className="text-sm uppercase tracking-[0.2em] text-orange-400 mb-6 block"
          >
            How I Work
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
          >
            My Process
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 60, rotateY: -20 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : { opacity: 0, y: 60, rotateY: -20 }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.15,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -15,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="text-center"
            >
              <div className="mb-6">
                <motion.div 
                  whileHover={{ 
                    scale: 1.2,
                    rotate: 360,
                    transition: { duration: 0.6 }
                  }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-500/20 to-red-600/20 border border-orange-500/30 flex items-center justify-center mx-auto mb-6"
                >
                  <step.icon className="w-10 h-10 text-orange-400" />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                  className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600"
                >
                  {step.number}
                </motion.div>
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}