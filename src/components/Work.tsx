import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { TiltCard } from './TiltCard';

export function Work() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'FinTech Mobile Banking App',
      category: 'Mobile App Design',
      description: 'A comprehensive mobile banking solution with intuitive UX and seamless transaction flows. Increased user engagement by 120%.',
      image: 'https://images.unsplash.com/photo-1707836916010-3c4ad261936c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBtb2NrdXAlMjBkZXNpZ258ZW58MXx8fHwxNzcwOTAzOTkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Mobile', 'UI/UX', 'Figma', 'iOS/Android'],
      gradient: 'from-cyan-500 to-blue-500',
      metrics: [
        { label: 'User Satisfaction', value: '4.8/5' },
        { label: 'Engagement', value: '+120%' },
      ],
    },
    {
      title: 'Enterprise Dashboard',
      category: 'Web Application',
      description: 'A powerful analytics dashboard for enterprise clients with real-time data visualization and customizable widgets.',
      image: 'https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc3MDg5MTM4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Web', 'Dashboard', 'Data Viz', 'Enterprise'],
      gradient: 'from-purple-500 to-pink-500',
      metrics: [
        { label: 'Time Saved', value: '45%' },
        { label: 'Adoption Rate', value: '92%' },
      ],
    },
    {
      title: 'E-Commerce Redesign',
      category: 'Website Redesign',
      description: 'Complete redesign of a major e-commerce platform focusing on conversion optimization and user trust.',
      image: 'https://images.unsplash.com/photo-1717996563514-e3519f9ef9f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBhcHBsaWNhdGlvbnxlbnwxfHx8fDE3NzA4OTE3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['E-Commerce', 'Conversion', 'A/B Testing'],
      gradient: 'from-emerald-500 to-teal-500',
      metrics: [
        { label: 'Conversion', value: '+85%' },
        { label: 'Revenue', value: '+2.3M' },
      ],
    },
    {
      title: 'Design System Creation',
      category: 'Design System',
      description: 'Built a comprehensive design system with 200+ components, tokens, and guidelines for a multi-product company.',
      image: 'https://images.unsplash.com/photo-1703676311066-34caf2cbee33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMGRlc2lnbiUyMHN5c3RlbXxlbnwxfHx8fDE3NzA5MDkzMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Design System', 'Components', 'Tokens'],
      gradient: 'from-orange-500 to-red-500',
      metrics: [
        { label: 'Components', value: '200+' },
        { label: 'Team Efficiency', value: '+60%' },
      ],
    },
  ];

  return (
    <section ref={ref} id="work" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6"
          >
            <span className="text-sm text-cyan-400">Published Works In Action</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent"
          >
            Featured Projects
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-slate-300 max-w-3xl mx-auto"
          >
            A selection of projects that showcase my design process and problem-solving abilities
          </motion.p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: "easeOut"
              }}
              className={`group grid lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              {/* Image with 3D Tilt */}
              <TiltCard className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <motion.div 
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.2, 0.3, 0.2]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 rounded-3xl blur-2xl`}
                ></motion.div>
                <div className="relative rounded-3xl overflow-hidden border border-cyan-500/20 group-hover:border-cyan-500/50 transition-all">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-60"></div>
                </div>
              </TiltCard>

              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <div className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs text-cyan-400 mb-4">
                  {project.category}
                </div>

                <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>

                <p className="text-slate-300 leading-relaxed mb-6">{project.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="p-4 bg-slate-900/50 border border-cyan-500/20 rounded-xl">
                      <div className="text-2xl font-bold text-cyan-400 mb-1">{metric.value}</div>
                      <div className="text-xs text-slate-400">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-800/50 border border-cyan-500/20 rounded-lg text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button className="group/btn inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
                  <span>View Case Study</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 border-2 border-cyan-500/50 rounded-lg hover:bg-cyan-500/10 transition-all inline-flex items-center gap-2">
            <span>View All Projects</span>
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}