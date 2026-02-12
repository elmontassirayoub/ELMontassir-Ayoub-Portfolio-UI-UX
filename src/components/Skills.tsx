import React from 'react';
import { 
  Figma, 
  Palette, 
  Users, 
  Code2, 
  Smartphone, 
  Layers, 
  Search, 
  BarChart3,
  Lightbulb,
  Zap
} from 'lucide-react';

export function Skills() {
  const skills = [
    {
      icon: Palette,
      title: 'UI Design',
      description: 'Pixel-perfect interfaces, design systems, and visual design',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Users,
      title: 'UX Research',
      description: 'User interviews, usability testing, and data analysis',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Figma,
      title: 'Figma Expert',
      description: 'Advanced prototyping, auto-layout, and component libraries',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Smartphone,
      title: 'Mobile Design',
      description: 'iOS and Android native design patterns and guidelines',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Layers,
      title: 'Design Systems',
      description: 'Scalable component libraries and design tokens',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Code2,
      title: 'Frontend Basics',
      description: 'HTML, CSS, and understanding of React development',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Search,
      title: 'User Testing',
      description: 'A/B testing, heatmaps, and conversion optimization',
      color: 'from-teal-500 to-cyan-500',
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Data-driven design decisions and metrics tracking',
      color: 'from-blue-500 to-purple-500',
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Creative solutions to complex design challenges',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Zap,
      title: 'Rapid Prototyping',
      description: 'Quick iterations and interactive prototypes',
      color: 'from-cyan-500 to-teal-500',
    },
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6">
            <span className="text-sm text-cyan-400">What I Bring to the Table</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>

          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            A comprehensive skill set spanning design, research, and collaboration
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group p-6 bg-slate-900/50 border border-cyan-500/20 rounded-2xl hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <skill.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{skill.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Tools */}
        <div className="mt-16 p-8 bg-slate-900/50 border border-cyan-500/20 rounded-2xl">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Tools I Use Daily</h3>
          
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Figma',
              'Adobe XD',
              'Sketch',
              'Photoshop',
              'Illustrator',
              'After Effects',
              'Framer',
              'Webflow',
              'Principle',
              'InVision',
              'Miro',
              'FigJam',
              'Notion',
              'Slack',
              'Jira',
            ].map((tool, idx) => (
              <div
                key={idx}
                className="px-6 py-3 bg-slate-800/50 border border-cyan-500/20 rounded-lg text-sm text-slate-300 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
