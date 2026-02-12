import React from 'react';
import { ArrowRight, Building2, Heart, ShoppingBag, FileText } from 'lucide-react';

interface CaseStudiesProps {
  onSelectCaseStudy: (id: string) => void;
}

export function CaseStudies({ onSelectCaseStudy }: CaseStudiesProps) {
  const caseStudies = [
    {
      id: 'government-portal',
      icon: Building2,
      title: 'Government Services Portal',
      client: 'Government Entity',
      description: 'Bilingual (Arabic/English) citizen services platform serving 2M+ users',
      tags: ['RTL/LTR Design', 'Accessibility', 'Design System'],
      gradient: 'from-blue-500 to-indigo-600',
      image: 'https://images.unsplash.com/photo-1761792425134-7e09471c5b55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwYnVpbGRpbmclMjBtb2Rlcm4lMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcwNzk4Njc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'healthcare-app',
      icon: Heart,
      title: 'Healthcare Management System',
      client: 'Enterprise Healthcare Provider',
      description: 'Patient portal and management system for 50+ clinics across the region',
      tags: ['User Research', 'Complex Workflows', 'Mobile-First'],
      gradient: 'from-emerald-500 to-teal-600',
      image: 'https://images.unsplash.com/photo-1695048441368-e913925d1e54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwZGlnaXRhbCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcwODQ1MzExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'ecommerce-platform',
      icon: ShoppingBag,
      title: 'Regional E-Commerce Platform',
      client: 'Enterprise Retailer',
      description: 'Arabic-first e-commerce platform with seamless RTL experience',
      tags: ['RTL Excellence', 'Conversion Optimization', 'Design System'],
      gradient: 'from-purple-500 to-pink-600',
      image: 'https://images.unsplash.com/photo-1768987439382-894ea4e2a736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaG9wcGluZyUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzA4NTU4MTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'document-management',
      icon: FileText,
      title: 'Enterprise Document Management',
      client: 'Government Agency',
      description: 'Secure document management system for sensitive government operations',
      tags: ['Information Architecture', 'Security UX', 'Workflows'],
      gradient: 'from-slate-500 to-slate-700',
      image: 'https://images.unsplash.com/photo-1705909770198-7e83c24e1616?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjBtaW5pbWFsfGVufDF8fHx8MTc3MDg0OTA1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <section id="case-studies" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <div className="inline-block px-4 py-2 bg-white rounded-full mb-6 shadow-sm">
            <span className="text-sm text-slate-700">Featured Work</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-6">
            Case Studies
          </h2>
          
          <p className="text-xl text-slate-600 leading-relaxed">
            Solving complex challenges for enterprise and government clients through 
            user-centered design and strategic thinking
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((study) => (
            <button
              key={study.id}
              onClick={() => onSelectCaseStudy(study.id)}
              className="group text-left bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${study.gradient} flex items-center justify-center`}>
                    <study.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm text-slate-500">{study.client}</span>
                </div>

                <h3 className="text-2xl text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {study.title}
                </h3>

                <p className="text-slate-600 mb-6 leading-relaxed">
                  {study.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {study.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-50 text-slate-700 rounded-lg text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-blue-600">
                  <span className="text-sm">View Case Study</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
