import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: 'Youssef Benali',
      role: 'CEO at WeDo Tech Agency',
      quote: 'The agency website redesign exceeded all expectations. Modern design perfectly represents our tech expertise.',
      avatar: 'YB',
      rating: 5,
    },
    {
      name: 'Amina Alaoui',
      role: 'Founder of Mon Fleury Parfums',
      quote: 'Our e-commerce platform is absolutely stunning. The elegant design perfectly captures the luxury essence of our perfumes. Sales have grown tremendously since launch.',
      avatar: 'AA',
      rating: 5,
    },
    {
      name: 'Omar Berrada',
      role: 'Product Manager at Maklti',
      quote: 'Working on both our web app and landing page was seamless. The user experience is intuitive and our conversion rate improved by 95%. Truly exceptional work.',
      avatar: 'OB',
      rating: 5,
    },
    {
      name: 'Zineb El Fassi',
      role: 'Director at The Cobbler Store',
      quote: 'The e-commerce design transformed our online presence completely. Customer feedback has been overwhelmingly positive and our cart abandonment rate dropped significantly.',
      avatar: 'ZF',
      rating: 5,
    },
    {
      name: 'Karim Idrissi',
      role: 'CEO of Gooto',
      quote: 'The mobile app design is phenomenal. User engagement increased by 140% and app store ratings went from 3.8 to 4.7. The UX is absolutely world-class.',
      avatar: 'KI',
      rating: 5,
    },
    {
      name: 'Mohamed El Khalfi',
      role: 'Mobile Application Developer at Afrikaluxe',
      quote: 'Our luxury shopping app came to life beautifully. The attention to detail and premium feel perfectly match our brand. Users love the seamless experience.',
      avatar: 'MK',
      rating: 5,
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
            Testimonials
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
          >
            What Clients Say
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.9 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -5,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-orange-500/50 transition-all"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                ))}
              </div>

              <Quote className="w-10 h-10 text-orange-500/30 mb-6" />

              <p className="text-gray-300 leading-relaxed mb-8 italic">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}