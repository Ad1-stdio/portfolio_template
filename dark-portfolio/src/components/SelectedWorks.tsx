import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    title: "Automotive Motion",
    image: "/images/automotive.png",
    colSpan: "md:col-span-7",
    aspect: "aspect-[4/3] md:aspect-[16/10]"
  },
  {
    title: "Urban Architecture",
    image: "/images/urban.png",
    colSpan: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-[4/5]"
  },
  {
    title: "Human Perspective",
    image: "/images/human.png",
    colSpan: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-[4/5]"
  },
  {
    title: "Brand Identity",
    image: "/images/brand.png",
    colSpan: "md:col-span-7",
    aspect: "aspect-[4/3] md:aspect-[16/10]"
  }
];

export const SelectedWorks: React.FC = () => {
  return (
    <section className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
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
                Selected Work
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl text-text-primary tracking-tight mb-4">
              Featured <span className="font-display italic">projects</span>
            </h2>
            <p className="text-muted md:text-lg">
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>

          <button className="hidden md:inline-flex relative group rounded-full text-sm px-6 py-3 border border-stroke text-text-primary items-center gap-2 hover:border-transparent transition-all">
            <span className="absolute inset-[-1px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity p-[1px]">
              <span className="absolute inset-0 bg-bg rounded-full" />
            </span>
            <span className="relative z-10 flex items-center gap-2">
              View all work <ArrowRight size={16} />
            </span>
          </button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className={`${project.colSpan} ${project.aspect} group relative overflow-hidden bg-surface border border-stroke rounded-3xl cursor-pointer`}
            >
              {/* Background Image */}
              <img 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Halftone Overlay */}
              <div 
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                  backgroundSize: '4px 4px'
                }}
              />

              {/* Hover Backdrop */}
              <div className="absolute inset-0 bg-bg/70 opacity-0 backdrop-blur-lg transition-opacity duration-500 group-hover:opacity-100 flex items-center justify-center">
                {/* Hover Label */}
                <div className="relative rounded-full p-[2px] overflow-hidden translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <div className="absolute inset-0 accent-gradient animate-gradient-shift [background-size:200%_100%]" />
                  <div className="relative bg-white text-black px-6 py-3 rounded-full flex items-center gap-2">
                    <span className="text-sm font-medium">View —</span>
                    <span className="font-display italic text-lg">{project.title}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
