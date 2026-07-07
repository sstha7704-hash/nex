import React, { useState } from 'react';
import { Search, Heart, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Navigation = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#EAEAEA] border-b border-black/10">
      <div className="max-w-[1600px] mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Left Navigation */}
          <div className="flex items-center gap-8">
            <a href="#mentors" className="text-sm font-medium tracking-wide hover:opacity-60 transition-opacity">
              FIND MENTORS
            </a>
            <a href="#sessions" className="text-sm font-medium tracking-wide hover:opacity-60 transition-opacity">
              GROUP SESSIONS
            </a>
            <a href="#resources" className="text-sm font-medium tracking-wide hover:opacity-60 transition-opacity">
              RESOURCES
            </a>
            <a href="#about" className="text-sm font-medium tracking-wide hover:opacity-60 transition-opacity">
              ABOUT US
            </a>
          </div>

          {/* Center Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <h1 className="text-2xl font-black tracking-[0.3em] text-black">
              NEXORA
            </h1>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            {isSearchOpen ? (
              <div className="w-48 transition-all duration-300">
                <Input
                  placeholder="Search..."
                  className="h-9 border-black/20 focus:border-black"
                  autoFocus
                  onBlur={() => setIsSearchOpen(false)}
                />
              </div>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="hover:opacity-60 transition-opacity"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
            
            <button className="text-sm font-medium tracking-wide hover:opacity-60 transition-opacity">
              LOGIN
            </button>
            
            <button className="hover:opacity-60 transition-opacity relative">
              <Heart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>
            
            <Button className="bg-black text-white hover:bg-black/80 h-9 px-6 font-medium tracking-wide">
              GET STARTED
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
