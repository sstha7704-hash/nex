import React, { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { mentors } from '../data/mock';

const BestOfNexora = () => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (mentorId) => {
    setFavorites(prev =>
      prev.includes(mentorId)
        ? prev.filter(id => id !== mentorId)
        : [...prev, mentorId]
    );
  };

  return (
    <section className="bg-[#EAEAEA] py-24">
      <div className="max-w-[1600px] mx-auto px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-black tracking-wide">
            BEST OF NEXORA
          </h2>
          <a href="#" className="text-sm font-medium tracking-wide underline underline-offset-4 hover:opacity-60 transition-opacity">
            VIEW ALL MENTORS
          </a>
        </div>

        {/* Mentor Grid */}
        <div className="grid grid-cols-4 gap-6">
          {mentors.map((mentor) => (
            <div key={mentor.id} className="group">
              <div className="relative mb-4 overflow-hidden bg-white">
                {/* Image */}
                <div className="aspect-square overflow-hidden">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(mentor.id)}
                  className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.includes(mentor.id)
                        ? 'fill-black stroke-black'
                        : 'stroke-black'
                    } transition-all`}
                  />
                </button>

                {/* Category Badge */}
                <div className="absolute bottom-3 left-3 bg-white px-3 py-1">
                  <span className="text-[10px] font-medium tracking-wider">
                    {mentor.category.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-2">
                <h3 className="font-bold text-sm">{mentor.name}</h3>
                <p className="text-xs text-black/60">{mentor.expertise}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-black stroke-black" />
                    <span className="text-xs font-medium">{mentor.rating}</span>
                  </div>
                  <span className="text-[10px] font-medium tracking-wider px-2 py-1 bg-black text-white">
                    {mentor.type.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestOfNexora;
