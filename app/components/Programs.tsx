'use client';

import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import {
  Brain,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Users,
  Wrench,
} from 'lucide-react';
import { programs } from '@/app/data/site';
import { fadeUp, staggerParent, viewportOnce } from '@/app/lib/animations';

const iconMap: Record<string, LucideIcon> = {
  Stethoscope,
  Brain,
  Users,
  Wrench,
  ShieldCheck,
  HeartHandshake,
};

export default function Programs() {
  return (
    <section id="programs" className="relative py-24">
      <div
        aria-hidden
        className="animate-breathe absolute top-40 -left-32 -z-10 h-96 w-96 rounded-full bg-sage-200/40 blur-3xl"
      />

      <div className="section-shell">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            خدمات و برنامه‌های درمانی
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-balance mt-5 text-3xl font-extrabold leading-[1.4] text-teal-950 sm:text-4xl"
          >
            مسیر درمان، قدم‌به‌قدم و متناسب با تو
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 leading-8 text-teal-900/70">
            هر فرد، داستانی متفاوت دارد؛ برنامه‌ی درمانی شما پس از ارزیابی
            دقیق پزشکی و روان‌شناختی، به‌صورت اختصاصی طراحی می‌شود.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {programs.map((program) => {
            const Icon = iconMap[program.icon];
            return (
              <motion.article
                key={program.title}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-3xl border border-teal-100/80 bg-white/70 p-8 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lifted"
              >
                <div
                  aria-hidden
                  className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-teal-100/60 blur-2xl transition-all duration-500 group-hover:bg-teal-200/70"
                />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sage-600 text-white shadow-soft">
                  <Icon className="h-7 w-7" strokeWidth={1.7} />
                </span>
                <h3 className="relative mt-6 text-lg font-bold text-teal-950">
                  {program.title}
                </h3>
                <p className="relative mt-3 text-[15px] leading-7 text-teal-900/70">
                  {program.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
