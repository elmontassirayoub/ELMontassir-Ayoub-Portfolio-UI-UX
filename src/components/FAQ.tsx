import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is your design process?',
      answer: 'My design process follows a structured approach: Discovery (research and understanding), Define (problem statement and goals), Design (wireframes to high-fidelity), and Deliver (handoff and iteration). I emphasize collaboration and user feedback throughout.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on scope and complexity. A simple website redesign might take 2-4 weeks, while a comprehensive product design with multiple features can take 2-3 months. I provide detailed timelines after understanding your requirements.',
    },
    {
      question: 'Do you work with startups or only enterprises?',
      answer: 'I work with both! I love helping startups bring their vision to life and also enjoy solving complex challenges for established enterprises. What matters most is the opportunity to create impactful design solutions.',
    },
    {
      question: 'What tools do you use for design?',
      answer: 'My primary tool is Figma for UI/UX design, prototyping, and collaboration. I also use Adobe Creative Suite for visual design, Miro for workshops, and various other tools depending on project needs.',
    },
    {
      question: 'Can you help with user research and testing?',
      answer: 'Absolutely! User research and testing are crucial parts of my process. I conduct user interviews, usability testing, A/B testing, and analytics analysis to ensure designs are grounded in real user needs and behaviors.',
    },
    {
      question: 'Do you provide design systems and documentation?',
      answer: 'Yes! I create comprehensive design systems with component libraries, design tokens, usage guidelines, and documentation. This ensures consistency and makes development more efficient.',
    },
    {
      question: 'What are your rates?',
      answer: 'My rates depend on project scope, timeline, and complexity. I offer both project-based and hourly rates. Let\'s discuss your needs and I\'ll provide a detailed proposal with transparent pricing.',
    },
    {
      question: 'How do you collaborate with development teams?',
      answer: 'I have a strong understanding of frontend development and use tools like Figma for seamless handoff. I provide detailed specs, work closely with developers, conduct QA reviews, and remain available for questions throughout implementation.',
    },
  ];

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6">
            <span className="text-sm text-cyan-400">Got Questions?</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            We've Got Answers
          </h2>

          <p className="text-xl text-slate-300">
            Everything you need to know about working with me
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-slate-900/50 border border-cyan-500/20 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <span className="text-lg font-semibold text-white pr-8">{faq.question}</span>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-cyan-400" />
                  ) : (
                    <Plus className="w-5 h-5 text-cyan-400" />
                  )}
                </div>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-slate-300 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Still have questions?</h3>
          <p className="text-slate-300 mb-6">
            Feel free to reach out and I'll be happy to answer any questions you have
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}
