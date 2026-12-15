
'use client';

import { motion } from 'motion/react';
import { Phone, ShieldCheck, HeartHandshake, Users, Clock } from 'lucide-react';
import { site, trustBadges } from '@/app/data/site';

const badgeIcons = [ShieldCheck, Users, Clock, HeartHandshake];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F5EF] pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-[#8FB996]/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-[#1F4D3A]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#1F4D3A]/10 bg-white/70 px-4 py-2 text-sm font-medium text-[#1F4D3A] shadow-sm backdrop-blur"
        >
          <HeartHandshake className="h-4 w-4 text-[#8FB996]" />
          <span>مرکز تخصصی ویژه آقایان در گرمدره کرج — دارای مجوز رسمی بهزیستی</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-balance text-3xl font-extrabold leading-[1.35] tracking-tight text-[#123D2E] md:text-5xl md:leading-[1.3]"
        >
          کمپ ترک اعتیاد آقایان در کرج؛{' '}
          <span className="text-[#2F7A5E]">تولدی دوباره، زندگی‌ات را پس بگیر</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#3E5B4F] md:text-lg"
        >
          در {site.name} در گرمدره کرج (نزدیک فردیس، شهر قدس و جاده مخصوص لشگری)، مسیر ترک اعتیاد و بازگشت به
          زندگی سالم را با برنامه‌های تخصصی، محیطی امن و کاملاً محرمانه آغاز می‌کنید.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="/#contact"
            className="inline-flex w-full items-center justify-center rounded-full bg-[#2F7A5E] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#2F7A5E]/20 transition hover:bg-[#25644D] sm:w-auto"
          >
            درخواست مشاوره محرمانه
          </a>
          <a
            href={`tel:${site.phoneDial}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#2F7A5E]/20 bg-white px-7 py-3.5 text-sm font-bold text-[#1F4D3A] shadow-sm transition hover:bg-[#F1F7F3] sm:w-auto"
          >
            <Phone className="h-4 w-4" />
            <span>تماس فوری با پذیرش</span>
            <span dir="ltr" className="font-sans">
              {site.phone}
            </span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {trustBadges.map((badge, index) => {
            const Icon = badgeIcons[index % badgeIcons.length];
            return (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-full border border-[#1F4D3A]/10 bg-white/80 px-4 py-2 text-xs font-medium text-[#1F4D3A] shadow-sm backdrop-blur md:text-sm"
              >
                <Icon className="h-4 w-4 text-[#2F7A5E]" />
                {badge}
              </span>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
