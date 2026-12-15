'use client';

import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BedDouble,
  Clock,
  Dumbbell,
  Lock,
  Salad,
  TreePine,
  CheckCircle2,
} from 'lucide-react';
import { facilities } from '@/app/data/site';
import { fadeUp, staggerParent, viewportOnce } from '@/app/lib/animations';

const iconMap: Record<string, LucideIcon> = {
  BedDouble,
  TreePine,
  Dumbbell,
  Salad,
  Clock,
  Lock,
};

const highlights = [
  'کادر مجرب و دلسوز در تمام ساعات',
  'پرونده‌ی درمانی کاملاً محرمانه',
  'محیطی دور از تنش و قضاوت',
  'همراهی خانواده در تمام مراحل',
];

export default function Facilities() {
  return (
    <section id="facilities" className="relative py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-teal-50/70 via-cream-100/60 to-cream-50" />

      <div className="section-shell">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.span variants={fadeUp} className="eyebrow">
              چرا سرای آهنگ البرز؟
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="text-balance mt-5 text-3xl font-extrabold leading-[1.4] text-teal-950 sm:text-4xl"
            >
              امکاناتی که آسایش و کرامت شما را اولویت می‌دانند
            </motion.h2>
          </motion.div>

          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-3 sm:grid-cols-2 lg:w-96"
          >
            {highlights.map((item) => (
              <motion.li
                key={item}
                variants={fadeUp}
                className="flex items-center gap-2 text-sm font-semibold text-teal-800"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-sage-600" />
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {facilities.map((facility) => {
            const Icon = iconMap[facility.icon];
            return (
              <motion.div
                key={facility.title}
                variants={fadeUp}
                className="group glass-card relative overflow-hidden p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lifted"
              >
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1 origin-right scale-x-0 bg-gradient-to-l from-teal-500 to-sage-500 transition-transform duration-500 group-hover:scale-x-100"
                />
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                  <Icon className="h-7 w-7" strokeWidth={1.7} />
                </span>
                <h3 className="mt-6 text-lg font-bold text-teal-950">
                  {facility.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-teal-900/70">
                  {facility.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
