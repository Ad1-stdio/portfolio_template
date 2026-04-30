import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const explorations = [
  { image: "/images/automotive.png", alt: "Exploration 1" },
  { image: "/images/urban.png", alt: "Exploration 2" },
  { image: "/images/human.png", alt: "Exploration 3" },
  { image: "/images/brand.png", alt: "Exploration 4" },
  { image: "/images/automotive.png", alt: "Exploration 5" },
  { image: "/images/urban.png", alt: "Exploration 6" },
];

export const Explorations: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current || !col1Ref.current || !col2Ref.current) return;

    const ctx = gsap.context(() => {
      // Pin the center content
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false,
      });

      // Parallax for columns
      gsap.to(col1Ref.current, {
        y: "-50%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.to(col2Ref.current, {
        y: "-70%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-bg min-h-[300vh] overflow-hidden">
      
      {/* Pinned Center Content */}
      <div 
        ref={contentRef} 
        className="absolute inset-0 z-10 h-screen flex flex-col items-center justify-center pointer-events-none"
      >
        <div className="text-center px-6 pointer-events-auto bg-bg/60 backdrop-blur-3xl py-12 px-16 rounded-[40px] border border-stroke/50 shadow-2xl">
          <p className="text-xs text-muted uppercase tracking-[0.3em] mb-6">
            Explorations
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl text-text-primary tracking-tight mb-6">
            Visual <span className="font-display italic">playground</span>
          </h2>
          <p className="text-muted md:text-lg max-w-md mx-auto mb-8">
            A collection of experimental designs, unreleased concepts, and visual studies.
          </p>
          
          <button className="inline-flex items-center gap-2 relative group rounded-full text-sm px-6 py-3 border border-stroke text-text-primary hover:border-transparent transition-all">
            <span className="absolute inset-[-1px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity p-[1px]">
              <span className="absolute inset-0 bg-bg rounded-full" />
            </span>
            <span className="relative z-10 flex items-center gap-2">
              <Palette size={16} /> Follow on Dribbble
            </span>
          </button>
        </div>
      </div>

      {/* Parallax Gallery */}
      <div className="absolute inset-0 z-20 pointer-events-none flex justify-center">
        <div className="w-full max-w-[1400px] h-full relative">
          
          {/* Column 1 (Left) */}
          <div 
            ref={col1Ref} 
            className="absolute left-4 md:left-24 top-[50vh] flex flex-col gap-12 md:gap-40 pointer-events-auto"
          >
            {explorations.slice(0, 3).map((item, i) => (
              <div 
                key={i} 
                className="w-[160px] md:w-[320px] aspect-square rounded-2xl md:rounded-[40px] overflow-hidden border border-stroke group cursor-pointer"
                style={{ transform: `rotate(${i % 2 === 0 ? '-6deg' : '3deg'})` }}
              >
                <img 
                  src={item.image} 
                  alt={item.alt} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
            ))}
          </div>

          {/* Column 2 (Right) */}
          <div 
            ref={col2Ref} 
            className="absolute right-4 md:right-24 top-[80vh] flex flex-col gap-12 md:gap-40 pointer-events-auto"
          >
            {explorations.slice(3, 6).map((item, i) => (
              <div 
                key={i} 
                className="w-[160px] md:w-[320px] aspect-square rounded-2xl md:rounded-[40px] overflow-hidden border border-stroke group cursor-pointer"
                style={{ transform: `rotate(${i % 2 === 0 ? '5deg' : '-4deg'})` }}
              >
                <img 
                  src={item.image} 
                  alt={item.alt} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
            ))}
          </div>

        </div>
      </div>
      
    </section>
  );
};
