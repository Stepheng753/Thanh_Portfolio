import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';

export interface FooterProps {
  brandName?: string;
}

export const Footer: React.FC<FooterProps> = ({ brandName = 'Thanh Vuong' }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#111111]/10 bg-[#fdfaf8] py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <a
              href="#"
              className="flex items-center gap-2 text-2xl font-bold font-serif tracking-tight text-[#111111] transition-colors"
            >
              <span>{brandName}</span>
              <span className="w-2 h-2 rounded-full bg-[#ef6f8e] inline-block" />
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#about" className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-[#111111] hover:text-[#ef6f8e] transition-colors">
              About
            </a>
            <a href="#testimonials" className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-[#111111] hover:text-[#ef6f8e] transition-colors">
              Students
            </a>
            <a href="#certifications" className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-[#111111] hover:text-[#ef6f8e] transition-colors">
              Certifications
            </a>
            <a href="#life-outside" className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-[#111111] hover:text-[#ef6f8e] transition-colors">
              Life Outside
            </a>
            <a href="#contact" className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-[#111111] hover:text-[#ef6f8e] transition-colors">
              Contact
            </a>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-2">
            <a
              href="mailto:thanhvg24@gmail.com"
              aria-label="Email Thanh Vuong"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/10 bg-white text-[#111111] transition-all duration-300 hover:bg-[#111111] hover:text-white shadow-xs"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="https://www.youtube.com/@thennnn6352"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Channel"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/10 bg-white text-[#111111] transition-all duration-300 hover:bg-[#111111] hover:text-white shadow-xs"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@thenthen248"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok Profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/10 bg-white text-[#111111] transition-all duration-300 hover:bg-[#111111] hover:text-white shadow-xs"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
            </a>

            {/* Back to Top */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-white transition-all duration-300 hover:bg-[#ef6f8e] hover:text-[#111111] cursor-pointer shadow-xs"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-10 border-t border-[#111111]/10 pt-6 text-center">
          <p className="text-xs sm:text-sm font-medium tracking-normal text-[#111111]/60">
            &copy; {new Date().getFullYear()} Thanh Vuong. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
