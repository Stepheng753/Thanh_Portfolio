import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';

export interface NavbarProps {
  brandName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ brandName = 'Thanh Vuong' }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Feedbacks', href: '#testimonials' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Personal', href: '#life-outside' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-nav transition-all">
      {/* Scroll Reading Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#ef6f8e] origin-left"
        style={{ scaleX }}
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:py-5">
        {/* Brand Logo / Wordmark */}
        <a
          href="#"
          className="group flex items-center gap-3 text-2xl sm:text-3xl font-bold font-serif tracking-tight text-[#111111] transition-colors"
        >
          <img
            src="/favicon.png"
            alt="Thanh Vuong Logo"
            className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span>{brandName}</span>
          <span className="w-2 h-2 rounded-full bg-[#ef6f8e] inline-block transition-transform duration-700 group-hover:scale-150" />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#111111] hover:text-[#ef6f8e] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#ef6f8e] hover:text-[#111111] px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#F7F7F4] shadow-xs hover:shadow-md transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 cursor-pointer"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-[#111111] hover:bg-[#f5f0eb] md:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="border-b border-[#111111]/5 bg-[#fdfaf8] px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-[#111111] hover:text-[#ef6f8e] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] hover:bg-[#ef6f8e] hover:text-[#111111] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.3em] text-[#F7F7F4]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
