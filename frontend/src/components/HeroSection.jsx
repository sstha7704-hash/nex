import React from 'react';
import { Button } from './ui/button';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-[#EAEAEA] pt-24 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-8 py-20">
        {/* Top Text */}
        <div className="flex justify-between items-start mb-8">
          <p className="text-sm tracking-[0.2em] font-medium">
            KNOWLEDGE THAT MOVES WITH YOU.
          </p>
          <p className="text-sm tracking-[0.2em] font-medium">
            ACTIVE MENTORSHIP 2026
          </p>
        </div>

        {/* 3D Text Overlap Section */}
        <div className="relative h-[500px] flex items-center justify-center mb-16">
          {/* Giant Background Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h1 className="text-[280px] font-black tracking-[-0.02em] text-black leading-none select-none">
              LEARN
            </h1>
          </div>

          {/* Overlapping Portrait */}
          <div className="relative z-10">
            <img
              src="https://images.pexels.com/photos/12396627/pexels-photo-12396627.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Professional Educator"
              className="h-[450px] w-auto object-cover"
              style={{
                filter: 'contrast(1.1) brightness(1.05)',
                mixBlendMode: 'normal'
              }}
            />
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-6">
          <Button className="bg-black text-white hover:bg-black/90 h-12 px-8 text-sm tracking-widest font-medium">
            [ JOIN AS LEARNER ]
          </Button>
          <button className="text-sm tracking-widest font-medium underline underline-offset-4 hover:opacity-60 transition-opacity">
            [ BECOME A MENTOR ]
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
