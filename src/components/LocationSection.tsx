import React from 'react';
import { RAJU_DATA } from '../data/restaurantData';
import { MapPin, Navigation, Clock, Phone, ExternalLink, Calendar, Info } from 'lucide-react';
import { LunchBreakRouteIllustration } from './LunchBreakRouteIllustration';
import { RajuGupshupLogo } from './RajuGupshupLogo';

interface LocationSectionProps {
  reducedMotion?: boolean;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ reducedMotion = false }) => {
  return (
    <section
      id="find-us"
      className="relative w-full bg-[#FDCC6E] text-[#4D3726] py-20 sm:py-28 px-5 sm:px-8 md:px-12 selection:bg-[#265121] selection:text-[#FDCC6E] scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-[#4D3726] leading-tight">
            Churchgate aaye?<br />
            <span className="text-[#265121]">Gupshup karke jaana.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Practical Stall Details Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-[#4D3726]/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-stone-100">
                <div className="flex items-center gap-3.5">
                  <RajuGupshupLogo className="w-12 h-12 rounded-xl shadow-md shrink-0" />
                  <div>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#265121] leading-none">
                      {RAJU_DATA.name}
                    </h3>
                    <p className="text-xs uppercase tracking-wider font-semibold text-stone-600 mt-1">
                      {RAJU_DATA.locationArea}
                    </p>
                  </div>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-[#FDCC6E]/30 text-[#265121] flex items-center justify-center">
                  <Navigation className="w-6 h-6" />
                </div>
              </div>

              {/* Practical Details List */}
              <div className="space-y-5 my-6 text-stone-700">
                {/* Stall Area / Address */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#265121] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase font-bold text-stone-600 block">Stall Area</span>
                    <p className="text-sm sm:text-base font-semibold text-stone-900 mt-0.5 leading-snug">
                      {RAJU_DATA.addressField.value}
                    </p>
                    <p className="text-xs text-stone-600 mt-1">
                      Landmark: {RAJU_DATA.addressField.landmark}
                    </p>
                    {!RAJU_DATA.addressField.isConfirmed && (
                      <span className="inline-block mt-1 text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        Pending exact stall stall-license number confirmation
                      </span>
                    )}
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#265121] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase font-bold text-stone-600 block">Opening Hours</span>
                    <p className="text-sm sm:text-base font-semibold text-stone-900 mt-0.5">
                      {RAJU_DATA.hoursField.value}
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{RAJU_DATA.hoursField.days}</span>
                    </p>
                  </div>
                </div>

                {/* Counter Phone / Contact */}
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#265121] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase font-bold text-stone-600 block">Counter Contact</span>
                    <p className="text-sm sm:text-base font-semibold text-stone-900 mt-0.5">
                      {RAJU_DATA.phoneField.value}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Practical Action Buttons */}
            <div className="pt-6 border-t border-stone-100 flex flex-col gap-3">
              <a
                href={RAJU_DATA.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-[#265121] text-[#FDCC6E] font-display font-bold text-sm text-center shadow-lg hover:bg-[#1B3B17] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 focus:ring-2 focus:ring-[#265121]"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions (Google Maps)</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>

              <p className="text-[11px] text-stone-600 text-center flex items-center justify-center gap-1">
                <Info className="w-3.5 h-3.5 text-stone-600" />
                <span>Opens direct Churchgate Station map view. Follow station East signs toward street level.</span>
              </p>
            </div>
          </div>

          {/* Right Column: Routine Illustration (Clearly marked as illustrative, NOT an accurate street map) */}
          <div className="lg:col-span-6 bg-[#265121] text-[#FDCC6E] rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-[#265121] flex flex-col justify-between min-h-[380px]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-[#FDCC6E] text-[#4D3726] font-black text-xs rounded-full uppercase tracking-wider">
                  The Lunch Break Routine
                </span>
                <span className="text-xs text-[#FDCC6E]/70">(Illustrative)</span>
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                How a lunch break works here
              </h3>
              <p className="text-xs sm:text-sm text-[#FDF9F0]/80 mt-1">
                A simple loop that keeps Mumbai moving between classes and meetings.
              </p>
            </div>

            {/* Illustrative Route Illustration with Animated Travelling Person */}
            <LunchBreakRouteIllustration reducedMotion={reducedMotion} />

            <div className="text-xs text-[#FDCC6E]/80 border-t border-[#FDCC6E]/20 pt-4">
              <span>
                Note: This diagram illustrates the daily break habit; use the Google Maps link for actual walking navigation.
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
