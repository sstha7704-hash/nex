import React from 'react';
import { ArrowRight } from 'lucide-react';
import { roles } from '../data/mock';

const RoleBanner = () => {
  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="grid grid-cols-3 gap-12">
          {roles.map((role) => (
            <div key={role.id} className="flex flex-col">
              {/* Portrait */}
              <div className="aspect-square mb-6 overflow-hidden">
                <img
                  src={role.image}
                  alt={role.title}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-black tracking-[0.2em] mb-3">
                {role.title}
              </h3>
              <p className="text-sm text-white/70 mb-6 leading-relaxed">
                {role.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-medium tracking-wide hover:gap-4 transition-all duration-300 group"
              >
                <span>[ {role.link}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <span>]</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoleBanner;
