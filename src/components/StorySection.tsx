import React from 'react';
import { Heart } from 'lucide-react';
import { CounterRoutineIllustration } from './CounterRoutineIllustration';

interface StorySectionProps {
  reducedMotion?: boolean;
}

export const StorySection: React.FC<StorySectionProps> = ({
  reducedMotion = false
}) => {
  return (
    <section
      id="our-story"
      className="relative w-full bg-[#FAF5E8] text-[#4D3726] py-20 sm:py-28 px-5 sm:px-8 md:px-12 selection:bg-[#265121] selection:text-[#FDCC6E] border-t border-[#4D3726]/10 scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Panel of Street Corner */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Counter Card */}
            <div className="counter-card relative rounded-3xl overflow-hidden shadow-xl border-4 border-[#265121]/15 bg-[#265121] text-[#FDCC6E] aspect-[4/3] flex flex-col justify-between p-5 sm:p-7">
              <div className="flex items-center justify-between z-10">
                <span className="px-3 py-1 bg-[#FDCC6E] text-[#4D3726] font-display font-black text-xs rounded-full uppercase tracking-wider">
                  South Mumbai Corner
                </span>
                <span className="text-xs font-mono text-[#FDCC6E]/80">Fresh Pressed</span>
              </div>

              {/* Looping Parcel Handoff Routine at the Counter */}
              <div className="my-auto py-1 sm:py-2 flex items-center justify-center overflow-hidden">
                <CounterRoutineIllustration reducedMotion={reducedMotion} />
              </div>

              <div className="flex items-center justify-between text-xs text-[#FDCC6E]/80 border-t border-[#FDCC6E]/20 pt-3 z-10">
                <span className="font-semibold">Pressed to order</span>
                <span>Spiced mint-coriander chutney</span>
              </div>
            </div>
          </div>

          {/* Right Column: Factual Introduction */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#265121]/10 text-xs font-bold uppercase tracking-wider text-[#265121]">
              <Heart className="w-3.5 h-3.5 fill-[#265121]" />
              <span>Neighbourhood Sandwich Stop</span>
            </div>

            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-[#4D3726] leading-[1.05] tracking-tight">
              Churchgate ki routine mein, <br />
              <span className="text-[#265121]">ek sandwich break.</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#4D3726]/90 leading-relaxed font-normal">
              <p>
                Outside the station rush, where daily commuters cross paths with college students and local office teams, Raju Gupshup is a straightforward sandwich stop for a quick, filling break.
              </p>
              <p>
                The menu combines classic Bombay-style spiced toasts with crusty, grooved panini bread—layered with fresh vegetables, melting cheese, and spicy mint-coriander chutney.
              </p>
              <p>
                Whether you have five minutes before the next train or twenty minutes between lectures, it is a place to share a hot diagonally sliced sandwich and catch up with friends.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
