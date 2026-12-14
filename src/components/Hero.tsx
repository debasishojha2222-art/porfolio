import React from 'react';
import { ArrowDownRight, MapPin, Download } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
  onSelectProjectById?: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const profileImage = '/assets/aistudio/retouch_2026071300350587.jpg_e52b4190.jpeg';

  return (
    <section className="relative overflow-hidden py-8 sm:py-10 lg:py-12 bg-hero-green-white">
      <div className="absolute inset-0 grain-overlay pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Bold Condensed Typography & Identity */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4 lg:pr-4">
            
            {/* Editorial Kicker */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-widest text-[#256630] uppercase">
              <span className="w-6 h-[2px] bg-[#2B7336]" />
              <span>Personal Portfolio</span>
              <span aria-hidden="true">·</span>
              <span>2026</span>
            </div>

            {/* Main Headline Stack: Bold Condensed Typography */}
            <div className="space-y-0.5">
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl xl:text-[5rem] font-bold tracking-tight text-[#0E3B20] leading-[0.95] uppercase">
                PORTFOLIO
              </h1>
              <div className="font-heading text-3xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold tracking-tight text-[#2B7336] leading-[0.95] uppercase">
                DEBASISH OJHA
              </div>
            </div>

            {/* Sub-Specializations Stack */}
            <div className="py-2 space-y-1 border-y border-[#2B7336]/18">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2B7336] shrink-0" />
                <span className="font-heading text-lg sm:text-xl lg:text-2xl font-semibold tracking-wider text-[#0E3B20] uppercase">
                  UI/UX DESIGNER
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5CA24D] shrink-0" />
                <span className="font-heading text-lg sm:text-xl lg:text-2xl font-semibold tracking-wider text-[#0E3B20]/90 uppercase">
                  GRAPHIC DESIGNER
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2B7336] shrink-0" />
                <span className="font-heading text-lg sm:text-xl lg:text-2xl font-semibold tracking-wider text-[#0E3B20]/80 uppercase">
                  VIDEO EDITOR
                </span>
              </div>
            </div>

            {/* Brief Introduction */}
            <p className="text-sm sm:text-base text-[#142618]/80 font-normal leading-relaxed max-w-xl">
              Specialized in crafting pixel-perfect digital interfaces, high-converting visual branding,
              and cinematic video edits. Blending creative design taste with modern workflow tools to turn
              complex ideas into memorable digital experiences.
            </p>

            {/* Location Metadata */}
            <div className="flex items-center text-xs sm:text-sm text-[#0E3B20]/80">
              <div className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#2B7336] shrink-0" />
                <span>Bhubaneswar, Odisha, India</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#2E7A38] to-[#134A26] rounded-xl hover:from-[#25652E] hover:to-[#0E3A1E] transition-all shadow-md hover:shadow-lg active:scale-98 text-center"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0E3B20] bg-white/90 border border-[#2B7336]/25 rounded-xl hover:bg-white hover:border-[#2B7336] transition-all shadow-xs text-center cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#2B7336]" />
                <span>View Resume / CV</span>
              </button>
            </div>

          </div>

          {/* Right Column: Original Profile Photograph in Clean Circular Frame */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative flex flex-col items-center">

              {/* Subtle Soft Green Backdrop Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 sm:w-72 h-56 sm:h-72 rounded-full bg-[#7FBC5B]/30 blur-3xl -z-10 pointer-events-none" />

              {/* Circular Frame - Gradient green ring */}
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 aspect-square rounded-full p-2 bg-gradient-to-b from-[#A8D684] via-[#3A8439] to-[#0B3E21] shadow-xl border-4 border-white transition-all">
                
                {/* Inner Circle Window */}
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0E3B20]">
                  
                  {/* Real photograph of Debasish Ojha */}
                  <img
                    src={profileImage}
                    alt="Debasish Ojha - Creative Designer and Video Editor"
                    className="w-full h-full object-cover object-[42%_18%] transition-all duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Gentle gradient scrim at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Clean Availability Caption beneath circle */}
              <div className="mt-3 py-1.5 px-4 rounded-full bg-white/95 border border-[#2B7336]/20 inline-flex items-center gap-2 shadow-xs text-xs">
                <span className="font-semibold text-[#0E3B20]">Available for Freelance &amp; Roles</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
