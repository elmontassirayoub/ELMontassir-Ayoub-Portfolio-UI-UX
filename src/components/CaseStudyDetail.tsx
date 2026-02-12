import React from 'react';
import { X, ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';

interface CaseStudyDetailProps {
  caseStudyId: string;
  onClose: () => void;
}

export function CaseStudyDetail({ caseStudyId, onClose }: CaseStudyDetailProps) {
  const caseStudyData: Record<string, any> = {
    'government-portal': {
      title: 'Government Services Portal',
      client: 'Government Entity',
      year: '2024',
      role: 'Lead UI/UX Designer',
      duration: '8 months',
      gradient: 'from-blue-500 to-indigo-600',
      
      overview: 'A comprehensive digital transformation project to create a unified government services portal serving over 2 million citizens. The platform needed to support both Arabic (RTL) and English (LTR) with equal excellence while maintaining accessibility standards and cultural sensitivity.',
      
      problem: {
        business: 'Citizens were frustrated with fragmented government services across multiple portals, leading to low adoption rates and high support costs. The government needed a unified platform to improve service delivery and digital transformation goals.',
        user: 'Users struggled with inconsistent interfaces, poor Arabic language support, and complex navigation. Many elderly and less tech-savvy citizens found existing portals inaccessible.',
      },
      
      process: [
        {
          phase: 'Research',
          activities: [
            'Conducted 30+ user interviews with diverse citizen demographics',
            'Analyzed existing portal analytics and support tickets',
            'Competitive analysis of international government portals',
            'Accessibility audit of current systems',
          ],
        },
        {
          phase: 'Define',
          activities: [
            'Created user personas for 5 key citizen segments',
            'Mapped service journeys identifying pain points',
            'Defined information architecture for 50+ services',
            'Established bilingual content strategy and guidelines',
          ],
        },
        {
          phase: 'Design',
          activities: [
            'Developed low-fidelity wireframes for core flows',
            'Built comprehensive design system supporting RTL/LTR',
            'Created high-fidelity prototypes in both languages',
            'Conducted WCAG 2.1 AA compliance reviews',
          ],
        },
        {
          phase: 'Validate',
          activities: [
            'Usability testing with 40+ participants',
            'Accessibility testing with assistive technology users',
            'Stakeholder review sessions with government departments',
            'Iterative refinements based on feedback',
          ],
        },
      ],
      
      uxDecisions: [
        {
          title: 'Service-First Navigation',
          description: 'Instead of departmental organization, we restructured navigation around citizen needs (e.g., "Getting Married" vs. "Ministry of Interior"). This reduced steps to complete services by 60%.',
        },
        {
          title: 'Progressive Disclosure',
          description: 'Complex forms were broken into logical steps with clear progress indicators. This reduced form abandonment from 45% to 12%.',
        },
        {
          title: 'Bilingual Consistency',
          description: 'Created mirrored experiences ensuring RTL Arabic and LTR English felt equally native, not translated. Cultural nuances in content hierarchy were carefully considered.',
        },
      ],
      
      designSystem: {
        description: 'Built a comprehensive design system supporting both RTL and LTR layouts with 100+ components, ensuring consistency across 50+ services.',
        features: [
          'Bidirectional component library',
          'Semantic color system with WCAG AAA contrast',
          'Typography scale optimized for Arabic and Latin scripts',
          'Spacing and layout tokens supporting both directions',
          'Comprehensive accessibility patterns',
        ],
      },
      
      rtlLtrShowcase: [
        {
          title: 'Dashboard - Arabic (RTL)',
          description: 'Right-to-left layout with Arabic typography, culturally appropriate iconography, and native reading flow.',
          language: 'Arabic',
          direction: 'RTL',
        },
        {
          title: 'Dashboard - English (LTR)',
          description: 'Left-to-right layout maintaining visual hierarchy and component consistency with the Arabic version.',
          language: 'English',
          direction: 'LTR',
        },
      ],
      
      accessibility: [
        'WCAG 2.1 AA compliant with AAA color contrast',
        'Full keyboard navigation support',
        'Screen reader optimization for Arabic and English',
        'High contrast mode and reduced motion support',
        'Tested with users using assistive technologies',
      ],
      
      outcome: {
        metrics: [
          { label: 'User Satisfaction', value: '4.7/5', change: '+85%' },
          { label: 'Task Completion Rate', value: '94%', change: '+60%' },
          { label: 'Support Tickets', value: '-72%', change: 'reduction' },
          { label: 'Mobile Traffic', value: '68%', change: '+45%' },
        ],
        impact: 'The new portal transformed citizen-government interaction, achieving 94% task completion rate and 4.7/5 user satisfaction. Support tickets decreased by 72%, saving significant operational costs. The design system became a national standard for government digital services.',
      },
    },
    
    'healthcare-app': {
      title: 'Healthcare Management System',
      client: 'Enterprise Healthcare Provider',
      year: '2023-2024',
      role: 'Senior UX/UI Designer',
      duration: '10 months',
      gradient: 'from-emerald-500 to-teal-600',
      
      overview: 'A comprehensive healthcare management platform connecting 50+ clinics with patients across the region. The system needed to handle complex medical workflows while remaining simple for patients of varying technical abilities.',
      
      problem: {
        business: 'The healthcare provider was losing patients to competitors due to poor digital experience. Administrative burden was high with manual appointment scheduling and fragmented patient records.',
        user: 'Patients struggled with booking appointments, accessing medical records, and communicating with healthcare providers. Medical staff dealt with inefficient workflows and system fragmentation.',
      },
      
      process: [
        {
          phase: 'Research',
          activities: [
            'Shadowed healthcare staff across 8 clinics',
            'Interviewed 50+ patients across age groups',
            'Analyzed appointment and patient flow data',
            'Mapped existing system workflows and pain points',
          ],
        },
        {
          phase: 'Define',
          activities: [
            'Created personas for patients, doctors, nurses, and admins',
            'Documented 15 critical user journeys',
            'Prioritized features based on impact and feasibility',
            'Established success metrics and KPIs',
          ],
        },
        {
          phase: 'Design',
          activities: [
            'Wireframed patient and staff interfaces',
            'Designed mobile-first patient experience',
            'Built responsive admin dashboards for clinic staff',
            'Created comprehensive component library',
          ],
        },
        {
          phase: 'Validate',
          activities: [
            'Conducted usability testing with real patients',
            'Pilot program at 3 clinics with iterative refinements',
            'Medical staff training and feedback sessions',
            'Accessibility testing with elderly users',
          ],
        },
      ],
      
      uxDecisions: [
        {
          title: 'Smart Appointment Booking',
          description: 'Intelligent booking system that learns patient preferences and suggests optimal appointment times. Reduced booking time from 8 minutes to under 2 minutes.',
        },
        {
          title: 'Unified Medical Timeline',
          description: 'Designed a chronological view of patient medical history accessible to both patients and providers. Improved diagnostic accuracy and patient understanding.',
        },
        {
          title: 'Critical Alert System',
          description: 'Developed a notification hierarchy that prioritized critical medical alerts without overwhelming users. Reduced alert fatigue by 80%.',
        },
      ],
      
      designSystem: {
        description: 'Created a healthcare-specific design system balancing clinical precision with patient-friendly interfaces.',
        features: [
          'Medical data visualization components',
          'Accessible form patterns for health information',
          'Status indication system for appointments and tests',
          'Privacy-first UI patterns',
          'Mobile-optimized patient interfaces',
        ],
      },
      
      rtlLtrShowcase: [
        {
          title: 'Patient Dashboard - Arabic',
          description: 'Arabic interface with cultural sensitivity in health communication and medical terminology.',
          language: 'Arabic',
          direction: 'RTL',
        },
        {
          title: 'Patient Dashboard - English',
          description: 'English interface maintaining consistency in medical data presentation.',
          language: 'English',
          direction: 'LTR',
        },
      ],
      
      accessibility: [
        'Large touch targets for elderly patients',
        'Clear medical terminology with plain language explanations',
        'High contrast for clinical data readability',
        'Voice input for hands-free operation',
        'Multi-language support including Arabic and English',
      ],
      
      outcome: {
        metrics: [
          { label: 'Patient Satisfaction', value: '4.8/5', change: '+92%' },
          { label: 'Appointment No-Shows', value: '-65%', change: 'reduction' },
          { label: 'Admin Time Saved', value: '12hrs/week', change: 'per clinic' },
          { label: 'Mobile Adoption', value: '78%', change: 'of bookings' },
        ],
        impact: 'The platform transformed healthcare delivery across 50+ clinics, with patient satisfaction reaching 4.8/5. No-show rates dropped 65%, saving significant operational costs. The mobile-first approach led to 78% of bookings happening on mobile devices.',
      },
    },

    'ecommerce-platform': {
      title: 'Regional E-Commerce Platform',
      client: 'Enterprise Retailer',
      year: '2023',
      role: 'Lead UI/UX Designer',
      duration: '6 months',
      gradient: 'from-purple-500 to-pink-600',
      
      overview: 'An Arabic-first e-commerce platform designed for regional retail excellence. The project required exceptional RTL design, cultural understanding, and conversion optimization for Middle Eastern markets.',
      
      problem: {
        business: 'The retailer\'s existing platform was an English design translated to Arabic, resulting in poor user experience and low conversion rates. They were losing market share to competitors with native Arabic experiences.',
        user: 'Arabic-speaking shoppers felt the platform was not designed for them. Navigation felt unnatural, product discovery was difficult, and the checkout process was confusing.',
      },
      
      process: [
        {
          phase: 'Research',
          activities: [
            'User research across 6 Middle Eastern markets',
            'Analysis of regional shopping behaviors and preferences',
            'Competitive analysis of regional and international platforms',
            'Cart abandonment and conversion funnel analysis',
          ],
        },
        {
          phase: 'Define',
          activities: [
            'Created personas for key customer segments',
            'Mapped shopping journeys from discovery to purchase',
            'Identified cultural preferences in e-commerce UX',
            'Defined conversion optimization opportunities',
          ],
        },
        {
          phase: 'Design',
          activities: [
            'Designed Arabic-first layouts and navigation',
            'Created visual hierarchy optimized for RTL reading',
            'Built streamlined checkout experience',
            'Developed trust-building UI patterns',
          ],
        },
        {
          phase: 'Validate',
          activities: [
            'A/B testing of key conversion flows',
            'User testing across different markets',
            'Cart abandonment analysis and optimization',
            'Performance and load time optimization',
          ],
        },
      ],
      
      uxDecisions: [
        {
          title: 'Arabic-First Design',
          description: 'Designed primarily in Arabic RTL, then adapted to English LTR. This ensured Arabic felt native, not translated. Visual hierarchy, spacing, and typography were optimized for Arabic script.',
        },
        {
          title: 'Trust Signals',
          description: 'Integrated culturally relevant trust indicators including cash-on-delivery prominence, security badges, and social proof. Increased checkout conversion by 45%.',
        },
        {
          title: 'Visual Product Discovery',
          description: 'Emphasized rich product imagery and visual browsing over text-heavy descriptions, aligning with regional shopping preferences.',
        },
      ],
      
      designSystem: {
        description: 'Built an e-commerce design system optimized for Arabic RTL with conversion-focused components.',
        features: [
          'RTL-optimized product cards and grids',
          'Arabic typography system with optimal readability',
          'Conversion-focused button and CTA patterns',
          'Trust and security UI components',
          'Responsive checkout flow components',
        ],
      },
      
      rtlLtrShowcase: [
        {
          title: 'Product Listing - Arabic (RTL)',
          description: 'Native Arabic experience with right-to-left product grids, filters, and navigation optimized for Arabic reading patterns.',
          language: 'Arabic',
          direction: 'RTL',
        },
        {
          title: 'Product Listing - English (LTR)',
          description: 'English version maintaining visual consistency while adapting layout for left-to-right reading.',
          language: 'English',
          direction: 'LTR',
        },
      ],
      
      accessibility: [
        'WCAG 2.1 AA compliance',
        'Keyboard navigation for all shopping flows',
        'High contrast product pricing and CTAs',
        'Clear error messages in checkout process',
        'Screen reader support for product information',
      ],
      
      outcome: {
        metrics: [
          { label: 'Conversion Rate', value: '5.2%', change: '+85%' },
          { label: 'Cart Abandonment', value: '-58%', change: 'reduction' },
          { label: 'Average Order Value', value: '+32%', change: 'increase' },
          { label: 'Mobile Sales', value: '71%', change: 'of total' },
        ],
        impact: 'The Arabic-first redesign transformed the platform into the region\'s leading e-commerce destination. Conversion rates increased 85%, cart abandonment dropped 58%, and mobile sales grew to 71% of total revenue.',
      },
    },

    'document-management': {
      title: 'Enterprise Document Management',
      client: 'Government Agency',
      year: '2022-2023',
      role: 'Senior UX/UI Designer',
      duration: '12 months',
      gradient: 'from-slate-500 to-slate-700',
      
      overview: 'A secure document management system for sensitive government operations, handling classified documents with complex approval workflows and strict security requirements.',
      
      problem: {
        business: 'The agency relied on paper-based processes and fragmented digital tools, leading to inefficiencies, security risks, and compliance challenges. Digital transformation was critical for operational excellence.',
        user: 'Government employees struggled with complex document workflows, unclear approval processes, and difficulty finding documents. Security protocols added friction without clear user benefit.',
      },
      
      process: [
        {
          phase: 'Research',
          activities: [
            'Shadowed users across 12 government departments',
            'Mapped existing document workflows and approval chains',
            'Security and compliance requirements analysis',
            'Identified pain points in current systems',
          ],
        },
        {
          phase: 'Define',
          activities: [
            'Created role-based user personas',
            'Documented complex approval workflows',
            'Defined information architecture for document classification',
            'Established security UX principles',
          ],
        },
        {
          phase: 'Design',
          activities: [
            'Designed intuitive document organization system',
            'Created workflow visualization and tracking',
            'Built permission and access control interfaces',
            'Developed search and filter capabilities',
          ],
        },
        {
          phase: 'Validate',
          activities: [
            'Usability testing with government staff',
            'Security review and penetration testing',
            'Workflow simulation and stress testing',
            'Training program development',
          ],
        },
      ],
      
      uxDecisions: [
        {
          title: 'Transparent Workflows',
          description: 'Visualized complex approval chains with clear status indicators. Users could see exactly where documents were in the process, reducing follow-up queries by 80%.',
        },
        {
          title: 'Smart Search',
          description: 'Built intelligent search with filters for classification level, department, date, and status. Reduced document retrieval time from hours to seconds.',
        },
        {
          title: 'Security Without Friction',
          description: 'Designed security controls that felt protective rather than obstructive. Used progressive disclosure to show security features only when relevant.',
        },
      ],
      
      designSystem: {
        description: 'Created a government-grade design system balancing security requirements with usability.',
        features: [
          'Role-based UI components',
          'Security classification indicators',
          'Workflow status visualization',
          'Audit trail and history patterns',
          'Document preview and annotation tools',
        ],
      },
      
      rtlLtrShowcase: [
        {
          title: 'Document Dashboard - Arabic',
          description: 'Arabic interface with right-to-left document organization and workflow visualization.',
          language: 'Arabic',
          direction: 'RTL',
        },
        {
          title: 'Document Dashboard - English',
          description: 'English interface maintaining consistency in document classification and workflow presentation.',
          language: 'English',
          direction: 'LTR',
        },
      ],
      
      accessibility: [
        'Government accessibility standards compliance',
        'Keyboard shortcuts for power users',
        'High contrast mode for classified information',
        'Clear visual hierarchy for security levels',
        'Screen reader support for all document metadata',
      ],
      
      outcome: {
        metrics: [
          { label: 'Processing Time', value: '-75%', change: 'reduction' },
          { label: 'User Adoption', value: '96%', change: 'within 3 months' },
          { label: 'Paper Usage', value: '-88%', change: 'reduction' },
          { label: 'Compliance Rate', value: '99.8%', change: 'achievement' },
        ],
        impact: 'The system transformed government document management, reducing processing time by 75% while maintaining 99.8% compliance. Paper usage dropped 88%, achieving significant cost savings and environmental impact. The platform became a model for digital transformation across government agencies.',
      },
    },
  };

  const study = caseStudyData[caseStudyId];

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Case study not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className={`relative bg-gradient-to-br ${study.gradient} text-white py-20`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Portfolio</span>
          </button>

          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl mb-6">{study.title}</h1>
            <p className="text-xl text-white/90 mb-8">{study.overview}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-sm text-white/70 mb-1">Client</div>
                <div className="text-white">{study.client}</div>
              </div>
              <div>
                <div className="text-sm text-white/70 mb-1">Year</div>
                <div className="text-white">{study.year}</div>
              </div>
              <div>
                <div className="text-sm text-white/70 mb-1">Role</div>
                <div className="text-white">{study.role}</div>
              </div>
              <div>
                <div className="text-sm text-white/70 mb-1">Duration</div>
                <div className="text-white">{study.duration}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 space-y-20">
        {/* Problem Statement */}
        <section>
          <h2 className="text-3xl text-slate-900 mb-8">The Challenge</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-red-50 border border-red-100 rounded-xl">
              <h3 className="text-lg text-slate-900 mb-3">Business Problem</h3>
              <p className="text-slate-600 leading-relaxed">{study.problem.business}</p>
            </div>
            
            <div className="p-6 bg-blue-50 border border-blue-100 rounded-xl">
              <h3 className="text-lg text-slate-900 mb-3">User Problem</h3>
              <p className="text-slate-600 leading-relaxed">{study.problem.user}</p>
            </div>
          </div>
        </section>

        {/* UX Process */}
        <section>
          <h2 className="text-3xl text-slate-900 mb-8">UX Process</h2>
          
          <div className="space-y-6">
            {study.process.map((phase: any, idx: number) => (
              <div key={idx} className="border border-slate-200 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${study.gradient} flex items-center justify-center text-white`}>
                    {idx + 1}
                  </div>
                  <h3 className="text-xl text-slate-900">{phase.phase}</h3>
                </div>
                
                <ul className="space-y-2 ml-16">
                  {phase.activities.map((activity: string, actIdx: number) => (
                    <li key={actIdx} className="flex items-start gap-3 text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Key UX Decisions */}
        <section>
          <h2 className="text-3xl text-slate-900 mb-8">Key UX Decisions</h2>
          
          <div className="space-y-6">
            {study.uxDecisions.map((decision: any, idx: number) => (
              <div key={idx} className="p-6 bg-slate-50 rounded-xl">
                <h3 className="text-xl text-slate-900 mb-3">{decision.title}</h3>
                <p className="text-slate-600 leading-relaxed">{decision.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Design System */}
        <section>
          <h2 className="text-3xl text-slate-900 mb-8">Design System</h2>
          
          <div className="p-8 border border-slate-200 rounded-xl">
            <p className="text-slate-600 leading-relaxed mb-6">{study.designSystem.description}</p>
            
            <div className="grid md:grid-cols-2 gap-4">
              {study.designSystem.features.map((feature: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RTL/LTR Showcase */}
        <section>
          <h2 className="text-3xl text-slate-900 mb-8">RTL & LTR Excellence</h2>
          
          <div className="space-y-8">
            {study.rtlLtrShowcase.map((showcase: any, idx: number) => (
              <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="p-6 bg-slate-50 border-b border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg text-slate-900">{showcase.title}</h3>
                    <span className="px-3 py-1 bg-white rounded-lg text-sm text-slate-600 border border-slate-200">
                      {showcase.language} ({showcase.direction})
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{showcase.description}</p>
                </div>
                
                <div className="p-8 bg-white">
                  <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center">
                    <div className="text-center text-slate-400">
                      <div className="text-4xl mb-2">{showcase.direction === 'RTL' ? '→' : '←'}</div>
                      <div className="text-sm">{showcase.language} Interface Preview</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Accessibility */}
        <section>
          <h2 className="text-3xl text-slate-900 mb-8">Accessibility Considerations</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            {study.accessibility.map((item: string, idx: number) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Outcome */}
        <section>
          <h2 className="text-3xl text-slate-900 mb-8">Outcome & Impact</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {study.outcome.metrics.map((metric: any, idx: number) => (
              <div key={idx} className="p-6 bg-slate-50 rounded-xl text-center">
                <div className="text-3xl text-blue-600 mb-2">{metric.value}</div>
                <div className="text-sm text-slate-600 mb-1">{metric.label}</div>
                <div className="text-xs text-green-600">{metric.change}</div>
              </div>
            ))}
          </div>
          
          <div className="p-8 bg-blue-50 border border-blue-100 rounded-xl">
            <p className="text-slate-700 leading-relaxed text-lg">{study.outcome.impact}</p>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-12">
          <button
            onClick={onClose}
            className="px-8 py-4 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all hover:shadow-lg inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to All Case Studies
          </button>
        </section>
      </div>
    </div>
  );
}
