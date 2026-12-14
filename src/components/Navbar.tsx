import React, { useState } from 'react';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/88 backdrop-blur-md border-b border-[#2B7336]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          className="group flex items-center gap-2 text-slate-900 whitespace-nowrap shrink-0"
        >
          <span className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#0E3B20] uppercase">
            Debasish Ojha
          </span>
        </a>

        {/* Zone 2: 4-5 Clean Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold tracking-wide text-[#0E3B20]/80">
          <a
            href="#about"
            className="hover:text-[#356B3D] transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#skills"
            className="hover:text-[#356B3D] transition-colors whitespace-nowrap shrink-0"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="hover:text-[#356B3D] transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="#gallery"
            className="hover:text-[#356B3D] transition-colors whitespace-nowrap shrink-0"
          >
            Showcase
          </a>
          <a
            href="#contact"
            className="hover:text-[#356B3D] transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + Resume */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0E3B20] bg-white border border-[#2B7336]/20 rounded-lg hover:border-[#2B7336] hover:bg-[#EAF6DE] transition-all whitespace-nowrap shadow-xs cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#2B7336]" />
            <span>Resume</span>
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#2E7A38] to-[#134A26] rounded-lg hover:from-[#25652E] hover:to-[#0E3A1E] transition-all shadow-xs whitespace-nowrap hover:shadow-md"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onOpenResume}
            className="p-2 text-xs font-semibold text-[#0E3B20] bg-white border border-[#2B7336]/20 rounded-lg"
            title="View Resume"
          >
            <FileText className="w-4 h-4 text-[#2B7336]" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#0E3B20] hover:bg-[#EAF6DE] rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#2B7336]/12 bg-white px-5 py-4 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-3 text-base font-semibold text-[#1E3A24]">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#356B3D] transition-colors"
            >
              About Me
            </a>
            <a
              href="#skills"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#356B3D] transition-colors"
            >
              Software Skills
            </a>
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#356B3D] transition-colors"
            >
              My Projects
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#356B3D] transition-colors"
            >
              Infinite Showcase
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#356B3D] transition-colors"
            >
              Contact
            </a>
          </nav>
          <div className="pt-3 border-t border-[#356B3D]/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-2.5 px-4 text-center text-sm font-semibold text-[#1E3A24] bg-white border border-[#356B3D]/20 rounded-lg"
            >
              View & Download Resume
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 text-center text-sm font-semibold text-white bg-[#356B3D] rounded-lg"
            >
              Get In Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
