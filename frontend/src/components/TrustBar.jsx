import React from 'react';
import { Lock, Zap, FolderOpen, Star } from 'lucide-react';
import { trustFeatures } from '../data/mock';

const TrustBar = () => {
  const iconMap = {
    Lock: Lock,
    Zap: Zap,
    FolderOpen: FolderOpen,
    Star: Star
  };

  return (
    <section className="bg-[#F5F5F5] py-16 border-y border-black/10">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="grid grid-cols-4 gap-12">
          {trustFeatures.map((feature) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <div key={feature.id} className="flex flex-col items-center text-center">
                <div className="mb-4">
                  <IconComponent className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-sm font-black tracking-[0.15em] mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-black/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
