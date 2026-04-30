import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Hls from 'hls.js';

export const Contact: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;
    
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const videoSrc = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls({ capLevelToPlayerSize: true });
      hls.loadSource(videoSrc);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
      return () => hls.destroy();
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoSrc;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {});
      });
    }
  }, []);

  const marqueeText = Array(10).fill("BUILDING THE FUTURE • ").join("");

  return (
    <footer className="relative bg-bg pt-16 md:pt-20 pb-8 overflow-hidden flex flex-col">
      {/* Background Video Flipped */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1] opacity-60 hue-rotate-60"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center px-6 mt-12 mb-24">
        <h2 className="text-5xl md:text-7xl lg:text-9xl text-text-primary tracking-tight mb-8 text-center max-w-4xl">
          Let's <span className="font-display italic">collaborate</span>
        </h2>
        
        <a 
          href="mailto:hello@adityarajsingh.com"
          className="relative group rounded-full text-base md:text-lg px-8 py-4 bg-text-primary text-bg hover:bg-bg hover:text-text-primary transition-all hover:scale-105"
        >
          <span className="absolute inset-0 rounded-full border border-transparent group-hover:border-transparent group-hover:bg-[linear-gradient(90deg,#89AACC,#4E85BF)] [mask-image:linear-gradient(#fff, #fff), linear-gradient(#fff, #fff)] [-webkit-mask-composite:destination-out] [mask-composite:exclude] p-[2px] opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10">hello@adityarajsingh.com</span>
        </a>
      </div>

      {/* Marquee */}
      <div className="relative z-10 w-full overflow-hidden whitespace-nowrap py-8 border-y border-stroke/30 bg-bg/40 backdrop-blur-md mb-8 md:mb-12">
        <div ref={marqueeRef} className="inline-block text-4xl md:text-6xl font-display italic text-text-primary/80">
          {marqueeText}{marqueeText}
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 bg-surface/50 backdrop-blur-md px-4 py-2 rounded-full border border-stroke/50">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          <span className="text-xs text-muted uppercase tracking-wider">Available for projects</span>
        </div>

        <div className="flex items-center gap-6">
          {['Twitter', 'LinkedIn', 'Dribbble', 'GitHub'].map((social) => (
            <a 
              key={social}
              href="#" 
              className="text-sm text-muted hover:text-text-primary transition-colors"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
