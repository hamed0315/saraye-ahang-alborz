
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeartPulse, Menu, Phone, X } from 'lucide-react';
import { navLinks, site } from '@/app/data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream-50/90 shadow-soft backdrop-blur-xl' : 'bg-cream-50/70 backdrop-blur-md'
      }`}
    >
      <div className="section-shell flex h-20 items-center justify-between gap-3 py-2">
        <a href="#home" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sage-600 text-white shadow-soft">
            <HeartPulse className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap text-base font-extrabold text-teal-950 xl:text-lg">
              {site.name}
            </span>
            <span className="block whitespace-nowrap text-[10px] font-medium text-teal-700 xl:text-[11px]">
              {site.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative shrink-0 whitespace-nowrap text-sm font-medium text-teal-900/80 transition-colors hover:text-teal-700 after:absolute after:-bottom-1.5 after:right-0 after:h-0.5 after:w-0 after:rounded-full after:bg-teal-500 after:transition-all hover:after:w-full xl:text-[15px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap lg:flex xl:gap-3">
          <a
            href={`tel:${site.phoneDial}`}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-teal-200 bg-white/80 px-3 py-2 text-xs font-semibold text-teal-800 transition hover:border-teal-400 hover:bg-white xl:px-4 xl:py-2.5 xl:text-sm"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span dir="ltr">{site.phone}</span>
          </a>
          <a
            href="/#contact"
            className="shrink-0 whitespace-nowrap rounded-full bg-gradient-to-l from-teal-600 to-teal-500 px-4 py-2.5 text-xs font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lifted xl:px-5 xl:text-sm"
          >
            مشاوره محرمانه رایگان
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="باز و بسته کردن منو"
          className="flex h-10 w-10 items-center justify-center rounded-2xl border border-teal-200 bg-white/80 text-teal-900 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-teal-100/70 bg-cream-50/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="section-shell flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-teal-900 transition hover:bg-teal-100/60"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-2xl bg-teal-600 px-4 py-3.5 text-center text-[15px] font-bold text-white"
              >
                مشاوره محرمانه رایگان
              </a>
              <a
                href={`tel:${site.phoneDial}`}
                className="flex items-center justify-center gap-2 rounded-2xl border border-teal-200 px-4 py-3 text-sm font-semibold text-teal-800"
              >
                <Phone className="h-4 w-4" />
                <span dir="ltr">{site.phone}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
