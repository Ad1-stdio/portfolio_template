import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';

const roles = ["Creative", "Fullstack", "Founder", "Scholar"];

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const videoSrc = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls({
        capLevelToPlayerSize: true,
      });
      hls.loadSource(videoSrc);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoSrc;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {});
      });
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    tl.fromTo(".name-reveal", 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
    );
    
    tl.fromTo(".blur-in",
      { opacity: 0, filter: "blur(10px)", y: 20 },
      { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
      "-=0.8"
    );
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 hue-rotate-60"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
        <div className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${scrolled ? 'shadow-md shadow-black/10' : ''}`}>
          {/* Logo */}
          <div className="w-9 h-9 rounded-full relative group cursor-pointer flex items-center justify-center transition-transform hover:scale-110">
            <div className="absolute inset-0 rounded-full accent-gradient group-hover:[background-position:right] transition-all duration-500" />
            <div className="absolute inset-[1.5px] rounded-full bg-bg flex items-center justify-center">
              <span className="font-display italic text-[13px] text-text-primary">AR</span>
            </div>
          </div>

          <div className="hidden md:block w-px h-5 bg-stroke mx-1" />

          {/* Nav Links */}
          <div className="flex items-center gap-1 mx-2">
            {["Home", "Work", "Resume"].map((link, i) => (
              <button
                key={link}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors ${
                  i === 0 
                    ? 'text-text-primary bg-stroke/50' 
                    : 'text-muted hover:text-text-primary hover:bg-stroke/50'
                }`}
              >
                {link}
              </button>
            ))}
          </div>

          <div className="w-px h-5 bg-stroke mx-1" />

          {/* Say Hi Button */}
          <button className="relative group text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 ml-1 text-text-primary">
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center gap-1.5 bg-surface/80 rounded-full backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 h-full">
              Say hi <ArrowUpRight size={14} />
            </span>
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 mt-16">
        <p className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8">
          COLLECTION '26
        </p>
        
        <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
          Aditya Raj Singh
        </h1>
        
        <p className="blur-in text-xl md:text-3xl text-text-primary mb-6 flex items-center gap-2">
          A 
          <span className="inline-block min-w-[120px] text-left">
            <span 
              key={roleIndex} 
              className="font-display italic animate-role-fade-in inline-block"
            >
              {roles[roleIndex]}
            </span>
          </span>
          lives in Delhi.
        </p>
        
        <p className="blur-in text-sm md:text-base text-muted max-w-md mb-12">
          Designing seamless digital interactions by focusing on the unique nuances which bring systems to life.
        </p>

        <div className="blur-in flex flex-wrap items-center justify-center gap-4">
          <button className="relative group rounded-full text-sm px-7 py-3.5 bg-text-primary text-bg hover:bg-bg hover:text-text-primary transition-all hover:scale-105">
            <span className="absolute inset-0 rounded-full border border-transparent group-hover:border-transparent group-hover:bg-[linear-gradient(90deg,#89AACC,#4E85BF)] [mask-image:linear-gradient(#fff, #fff), linear-gradient(#fff, #fff)] [-webkit-mask-composite:destination-out] [mask-composite:exclude] p-[2px] opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative z-10">See Works</span>
          </button>
          
          <button className="relative group rounded-full text-sm px-7 py-3.5 border-2 border-stroke bg-bg text-text-primary hover:border-transparent transition-all hover:scale-105">
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity p-[2px]">
              <span className="absolute inset-[2px] bg-bg rounded-full" />
            </span>
            <span className="relative z-10">Reach out...</span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 z-10 flex flex-col items-center gap-4">
        <span className="text-xs text-muted uppercase tracking-[0.2em]">SCROLL</span>
        <div className="w-px h-10 bg-stroke relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-text-primary animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
