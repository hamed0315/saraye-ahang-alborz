'use client';

import { motion } from 'motion/react';
import { ChevronDown, HeartPulse, PhoneCall, ShieldCheck, Sparkles } from 'lucide-react';
import { heroImage, site, trustBadges } from '@/app/data/site';
import { fadeUp, staggerParent, viewportOnce } from '@/app/lib/animations';

const badgeIcons = [HeartPulse, Sparkles, ShieldCheck];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt=""
          className="h-full w-full object-cover object-bottom"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream-50/92 via-cream-50/78 to-cream-50" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-cream-100/40 to-teal-100/50" />
      </div>

      <div
        aria-hidden
        className="animate-breathe absolute -top-24 left-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-teal-200/50 blur-3xl"
      />

      <div className="section-shell">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="eyebrow mx-auto bg-white/70 backdrop-blur"
          >
            <Sparkles className="h-4 w-4 text-teal-600" />
            شروع دوباره، از همین‌جا ممکن است
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-balance mt-6 text-4xl font-extrabold leading-[1.25] text-teal-950 sm:text-5xl lg:text-[3.4rem]"
          >
            تولدی دوباره؛
            <span className="bg-gradient-to-l from-teal-700 via-teal-600 to-sage-600 bg-clip-text text-transparent">
              {' '}
              زندگی‌ات را پس بگیر
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-teal-900/75"
          >
            در {site.name}، با تیمی از پزشکان متخصص و روانشناسان مجرب، در
            محیطی آرام، امن و کاملاً محرمانه، مسیر ترک اعتیاد و بازگشت به
            زندگی سالم را هموار می‌کنیم. تو تنها نیستی؛ همین امروز قدم
            اول را بردار.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="w-full rounded-full bg-gradient-to-l from-teal-600 to-teal-500 px-8 py-4 text-base font-bold text-white shadow-lifted transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto"
            >
              درخواست مشاوره محرمانه
            </a>
            <a
              href={`tel:${site.phoneDial}`}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-teal-300/80 bg-white/80 px-8 py-4 text-base font-bold text-teal-800 shadow-soft backdrop-blur transition hover:bg-white sm:w-auto"
            >
              <PhoneCall className="h-5 w-5" />
              تماس فوری با درمان
            </a>
          </motion.div>

          <motion.ul
            variants={staggerParent}
            initial="hidden"
            animate="visible"
            className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-3"
          >
            {trustBadges.map((badge, i) => {
              const Icon = badgeIcons[i % badgeIcons.length];
              return (
                <motion.li
                  key={badge}
                  variants={fadeUp}
                  className="glass-card flex items-center gap-2 px-5 py-3 text-sm font-semibold text-teal-900"
                >
                  <Icon className="h-5 w-5 text-teal-600" />
                  {badge}
                </motion.li>
              );
            })}
          </motion.ul>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="رفتن به بخش بعدی"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-2 left-1/2 hidden -translate-x-1/2 text-teal-700/70 sm:block"
      >
        <ChevronDown className="h-7 w-7 animate-bounce" />
      </motion.a>
    </section>
  );
}
