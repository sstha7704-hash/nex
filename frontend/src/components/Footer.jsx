import React from 'react';
import { Mail, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="grid grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black tracking-[0.3em] mb-6">NEXORA</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Empowering learners and mentors to connect, grow, and achieve excellence together.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-xs font-black tracking-[0.2em] mb-4">PLATFORM</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Find Mentors</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Group Sessions</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Resources</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Enterprise</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-black tracking-[0.2em] mb-4">COMPANY</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-black tracking-[0.2em] mb-4">STAY UPDATED</h4>
            <p className="text-sm text-white/60 mb-4">
              Get the latest mentorship insights.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/10 border border-white/20 px-3 py-2 text-sm focus:outline-none focus:border-white transition-colors"
              />
              <button className="bg-white text-black px-4 py-2 text-sm font-medium hover:bg-white/90 transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex justify-between items-center">
          <p className="text-xs text-white/40">
            © 2026 NEXORA. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
