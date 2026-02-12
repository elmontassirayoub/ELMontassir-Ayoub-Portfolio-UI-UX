import React, { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { TiltCard } from './TiltCard';
import monFleuryImage from 'figma:asset/0e16616544cda69c0b537225d432c502f29a60a5.png';
import gootoAppImage from 'figma:asset/5496c460ec3757a2b55733ffa5ea726d7a685d78.png';
import afrikaluxeAppImage from 'figma:asset/346a8c1226df4a50e42365336d89844d137dfa82.png';
import cobblerStoreImage from 'figma:asset/04f68ddebf59f2534e16b84138566185987485ea.png';

export function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const projects = [
    {
      title: 'WeDo Tech Agency',
      category: 'Agency Website',
      image: 'https://images.unsplash.com/photo-1764588037085-a78240016f8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MDg0NTg2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-orange-500 to-red-600',
      url: 'https://wedotechagency.com',
    },
    {
      title: 'Mon Fleury Parfums',
      category: 'E-Commerce',
      image: monFleuryImage,
      gradient: 'from-pink-500 to-rose-600',
      url: 'https://monfleuryparfums.com',
    },
    {
      title: 'Maklti App',
      category: 'Web Application',
      image: 'https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc3MDg5MTM4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-yellow-500 to-orange-500',
      url: 'https://app.maklti.ma',
    },
    {
      title: 'Maklti Landing Page',
      category: 'Landing Page',
      image: 'https://images.unsplash.com/photo-1717996563514-e3519f9ef9f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBhcHBsaWNhdGlvbnxlbnwxfHx8fDE3NzA4OTE3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-amber-500 to-orange-600',
      url: 'https://maklti-ma-landing-page-lohmv8fwt-xenovanis-projects.vercel.app',
    },
    {
      title: 'The Cobbler Store',
      category: 'E-Commerce',
      image: cobblerStoreImage,
      gradient: 'from-red-500 to-pink-600',
      url: 'https://thecobblerstore.com/en',
    },
    {
      title: 'Gooto App',
      category: 'Mobile App',
      image: gootoAppImage,
      gradient: 'from-emerald-500 to-teal-600',
      url: 'https://play.google.com/store/apps/details?id=com.otot.gooto&hl=en',
    },
    {
      title: 'Afrikaluxe App',
      category: 'Mobile App',
      image: afrikaluxeAppImage,
      gradient: 'from-purple-500 to-indigo-600',
      url: 'https://play.google.com/store/apps/details?id=com.afrikaluxe.app&hl=en',
    },
  ];

  return (
    <section ref={ref} id="portfolio" className="py-20 md:py-32 px-4 md:px-8 relative overflow-hidden">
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
            Published Works
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
          >
            Featured Projects
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E160C] via-[#3E160C]/80 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

              {/* Gradient Accent */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity`}></div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="text-xs uppercase tracking-wider text-orange-400 mb-2"
                >
                  {project.category}
                </motion.span>
                <h3 className="text-xl md:text-2xl font-bold mb-3">{project.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-400 group-hover:text-orange-400 transition-colors">
                  <span>View Project</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}