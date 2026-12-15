'use client';

import { HeartPulse, PhoneCall, ShieldCheck } from 'lucide-react';
import { navLinks, site } from '@/app/data/site';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-teal-950 text-teal-50">
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-teal-700/25 blur-3xl"
      />

      <div className="section-shell relative py-16">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sage-600 text-white">
                <HeartPulse className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <span>
                <span className="block text-xl font-extrabold text-white">
                  {site.name}
                </span>
                <span className="block text-xs text-teal-200/80">{site.tagline}</span>
              </span>
            </a>
            <p className="mt-6 max-w-md text-sm leading-8 text-teal-100/70">
              مرکز تخصصی درمان اعتیاد و بازتوانی در دامنه‌های آرام البرز؛
              با تیمی از پزشکان، روانشناسان و مشاوران مجرب، در محیطی امن،
              خصوصی و سرشار از امید.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-teal-200/90">
              <ShieldCheck className="h-4 w-4" />
              محرمانگی کامل اطلاعات، پایبندی به کرامت انسانی
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">دسترسی سریع</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-teal-100/70 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">تماس اضطراری</h3>
            <a
              href={`tel:${site.emergencyDial}`}
              className="mt-5 flex items-center gap-3 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500 text-white">
                <PhoneCall className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs text-teal-200/80">پذیرش ۲۴ ساعته</span>
                <span className="block text-lg font-extrabold text-white" dir="ltr">
                  {site.emergency}
                </span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-7 text-teal-100/70">{site.address}</p>
            <p className="mt-3 text-sm text-teal-100/70">تلفن مرکز: {site.phone}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-teal-200/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name} — تمامی حقوق محفوظ است.</p>
          <p>هر تماس، محرمانه باقی می‌ماند.</p>
        </div>
      </div>
    </footer>
  );
}
