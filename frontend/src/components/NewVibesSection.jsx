import React from 'react';
import { Button } from './ui/button';

const NewVibesSection = () => {
  return (
    <section className="bg-[#EAEAEA] py-24">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-xs tracking-[0.3em] font-medium mb-8 text-black/60">
              NEW SEASON
            </p>
            <h2 className="text-[120px] font-black leading-[0.85] tracking-tight mb-8">
              NEW
              <br />
              SKILLS
              <br />
              <span className="text-black/40">/</span>
              <br />
              NEW
              <br />
              VIBES
            </h2>
            <p className="text-base leading-relaxed mb-10 max-w-md text-black/80">
              Discover everything new and trending in development, design, and product architecture.
            </p>
            <Button className="bg-black text-white hover:bg-black/90 h-12 px-10 text-sm tracking-widest font-medium">
              [ EXPLORE ALL SKILLS ]
            </Button>
          </div>

          {/* Right Portrait */}
          <div className="flex justify-end">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1590650213165-c1fef80648c4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjB0ZWFjaGVyfGVufDB8fHx8MTc4MzQwMjg3M3ww&ixlib=rb-4.1.0&q=85"
                alt="Mentor"
                className="w-[450px] h-[600px] object-cover"
                style={{
                  filter: 'contrast(1.05)'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewVibesSection;
