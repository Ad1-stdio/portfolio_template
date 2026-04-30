import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const entries = [
  {
    title: "Designing for the Void",
    date: "OCT 12, 2026",
    readTime: "5 MIN READ",
    image: "/images/human.png"
  },
  {
    title: "The Architecture of Motion",
    date: "SEP 28, 2026",
    readTime: "8 MIN READ",
    image: "/images/automotive.png"
  },
  {
    title: "Why Typography Matters More",
    date: "AUG 14, 2026",
    readTime: "4 MIN READ",
    image: "/images/brand.png"
  },
  {
    title: "Scaling Digital Experiences",
    date: "JUL 03, 2026",
    readTime: "6 MIN READ",
    image: "/images/urban.png"
  }
];

export const Journal: React.FC = () => {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1000px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-16"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Journal
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl text-text-primary tracking-tight mb-4">
              Recent <span className="font-display italic">thoughts</span>
            </h2>
            <p className="text-muted md:text-lg">
              Writing about design, engineering, and the spaces between.
            </p>
          </div>

          <button className="hidden md:inline-flex relative group rounded-full text-sm px-6 py-3 border border-stroke text-text-primary items-center gap-2 hover:border-transparent transition-all">
            <span className="absolute inset-[-1px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity p-[1px]">
              <span className="absolute inset-0 bg-bg rounded-full" />
            </span>
            <span className="relative z-10 flex items-center gap-2">
              View all <ArrowRight size={16} />
            </span>
          </button>
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col gap-4">
          {entries.map((entry, idx) => (
            <motion.a 
              href="#"
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-4 sm:p-3 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-colors"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 overflow-hidden rounded-full">
                  <img 
                    src={entry.image} 
                    alt={entry.title} 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                  />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl text-text-primary mb-1 group-hover:text-accent transition-colors">
                    {entry.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-muted tracking-wider">
                    <span>{entry.date}</span>
                    <span className="w-1 h-1 rounded-full bg-stroke" />
                    <span>{entry.readTime}</span>
                  </div>
                </div>
              </div>
              
              <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-full border border-stroke mr-2 group-hover:bg-text-primary group-hover:text-bg transition-colors">
                <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
