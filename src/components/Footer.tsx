import React, { useState, useEffect } from 'react';
import { FriendA, FriendB } from './IllustratedFriends';
import { RAJU_DATA } from '../data/restaurantData';
import { ArrowUp, Heart } from 'lucide-react';
import { RajuGupshupLogo } from './RajuGupshupLogo';

interface FooterProps {
  onReducedMotionToggle: () => void;
  reducedMotion: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onReducedMotionToggle, reducedMotion }) => {
  const [bubble1, setBubble1] = useState(false);
  const [bubble2, setBubble2] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setBubble1(true);
      setBubble2(true);
      return;
    }
    const t1 = setTimeout(() => setBubble1(true), 600);
    const t2 = setTimeout(() => setBubble2(true), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reducedMotion]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#1A3816] text-[#FDCC6E] pt-20 pb-16 px-5 sm:px-8 md:px-12 overflow-hidden border-t-2 border-[#FDCC6E]/20">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center">
        
        {/* Closing Conversation: "Kal bhi?" "Yahin." */}
        <div className="w-full max-w-xl flex flex-col items-center mb-16">
          <div className="relative w-full max-w-md aspect-[16/9] flex items-end justify-between px-6 pb-2">
            {/* Friend A farewell */}
            <div className="relative">
              <div
                className={`absolute -top-14 -left-2 transition-all duration-300 ${
                  bubble1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
              >
                <div className="bg-[#FDCC6E] text-[#4D3726] font-display font-extrabold text-sm sm:text-base px-3.5 py-1.5 rounded-xl shadow-lg border border-[#4D3726]/10">
                  Kal bhi? 👋
                </div>
              </div>

              <FriendA
                headRotation={bubble1 ? 4 : 0}
                armRotation={bubble1 ? 16 : 0}
                className="w-28 sm:w-36 scale-75 origin-bottom-left"
              />
            </div>

            {/* Closing Headline */}
            <div className="text-center my-auto px-2">
              <span className="text-xs uppercase tracking-widest text-[#FDCC6E]/60 block mb-1">
                See you tomorrow
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                Agli gupshup<br />
                <span className="text-[#FDCC6E]">Raju pe.</span>
              </h3>
            </div>

            {/* Friend B farewell */}
            <div className="relative">
              <div
                className={`absolute -top-14 -right-2 transition-all duration-300 ${
                  bubble2 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
              >
                <div className="bg-[#FDCC6E] text-[#4D3726] font-display font-extrabold text-sm sm:text-base px-3.5 py-1.5 rounded-xl shadow-lg border border-[#4D3726]/10">
                  Yahin. 🤝
                </div>
              </div>

              <FriendB
                headRotation={bubble2 ? -4 : 0}
                armRotation={bubble2 ? -12 : 0}
                className="w-28 sm:w-36 scale-75 origin-bottom-right"
              />
            </div>
          </div>
        </div>

        {/* Official Brand Logo & Signature Tagline */}
        <div className="w-full flex flex-col items-center justify-center py-10 border-y border-[#FDCC6E]/15">
          <RajuGupshupLogo
            className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-300 mb-2"
          />
          <p className="font-display font-bold text-lg sm:text-xl md:text-2xl text-[#FDCC6E] tracking-tight mt-2">
            “Pet bhare, mann nahi.”
          </p>
        </div>

        {/* Practical Navigation & Stall Info */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 pb-8 text-sm">
          {/* Quick Navigation */}
          <div>
            <h4 className="font-display font-bold text-base text-white mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-[#FDCC6E]/80">
              <li>
                <a href="#menu" className="hover:text-white transition-colors">Daily Menu</a>
              </li>
              <li>
                <a href="#gupshup" className="hover:text-white transition-colors">Gupshup Corner</a>
              </li>
              <li>
                <a href="#our-story" className="hover:text-white transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#find-us" className="hover:text-white transition-colors">Stall Location & Hours</a>
              </li>
            </ul>
          </div>

          {/* Stall Info */}
          <div>
            <h4 className="font-display font-bold text-base text-white mb-3">Stall Summary</h4>
            <p className="text-[#FDCC6E]/80 leading-relaxed">
              {RAJU_DATA.addressField.value}
            </p>
            <p className="text-xs text-[#FDCC6E]/60 mt-1">
              {RAJU_DATA.hoursField.value} · {RAJU_DATA.hoursField.days}
            </p>
            <p className="text-xs text-[#FDCC6E]/60 mt-2">
              {RAJU_DATA.disclaimer}
            </p>
          </div>

          {/* Preferences & Scroll to Top */}
          <div className="flex flex-col items-start md:items-end justify-between">
            <div>
              <h4 className="font-display font-bold text-base text-white mb-2 md:text-right">Preferences</h4>
              <button
                onClick={onReducedMotionToggle}
                className="px-3.5 py-1.5 rounded-lg border border-[#FDCC6E]/30 text-xs font-semibold text-[#FDCC6E] hover:border-[#FDCC6E] hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FDCC6E]"
              >
                {reducedMotion ? "Enable Motion" : "Reduce Motion"}
              </button>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-6 md:mt-0 flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDCC6E] text-[#4D3726] font-display font-bold text-xs shadow-md hover:bg-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="w-full pt-8 border-t border-[#FDCC6E]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FDCC6E]/60 gap-3">
          <p>© {new Date().getFullYear()} {RAJU_DATA.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Freshly toasted with</span>
            <Heart className="w-3.5 h-3.5 fill-[#FDCC6E] text-[#FDCC6E]" />
          </p>
        </div>

      </div>
    </footer>
  );
};
