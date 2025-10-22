
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10"></div>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
        poster="https://picsum.photos/seed/hero/1920/1080"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-a-bride-and-groom-holding-hands-in-a-field-of-flowers-40816-large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="relative z-20 px-4 text-white">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif-display font-semibold mb-4 tracking-wider">
          LUCIE STUDIO
        </h1>
        <p className="text-sm md:text-base font-light text-slate-200 tracking-widest uppercase">
          Your passion is capturing great memories. So is ours
        </p>
      </div>
      <div className="absolute bottom-10 z-20 text-white animate-bounce">
        <a href="#album" aria-label="Xem album của chúng tôi">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7"></path>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
