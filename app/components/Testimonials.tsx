'use client';

import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '@/app/data/site';
import { fadeUp, staggerParent, viewportOnce } from '@/app/lib/animations';

export default function Testimonials() {
  return (
    <section id="stories" className="relative py-24">
      <div
        aria-hidden
        className="animate-breathe absolute -right-32 top-24 -z-10 h-96 w-96 rounded-full bg-teal-200/40 blur-3xl"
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
            داستان‌های موفقیت
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-balance mt-5 text-3xl font-extrabold leading-[1.4] text-teal-950 sm:text-4xl"
          >
            روایت‌هایی واقعی، به شکل ناشناس
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 leading-8 text-teal-900/70">
            این‌ها صدای کسانی است که مسیر بهبودی را از همین‌جا شروع کردند.
            برای حفظ محرمانگی، همه‌ی روایت‌ها بدون نام منتشر می‌شوند.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {testimonials.map((item, i) => (
            <motion.figure
              key={i}
              variants={fadeUp}
              className="glass-card relative flex flex-col p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lifted"
            >
              <Quote className="h-9 w-9 text-teal-300" strokeWidth={1.5} />
              <blockquote className="mt-4 flex-1 text-[15px] leading-8 text-teal-900/85">
                {item.quote}
              </blockquote>
              <div className="mt-6 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 fill-sand-300 text-sand-300"
                  />
                ))}
              </div>
              <figcaption className="mt-4 border-t border-teal-100 pt-4">
                <p className="text-sm font-bold text-teal-950">{item.author}</p>
                <p className="mt-1 text-xs text-teal-700">{item.detail}</p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 text-center text-xs leading-6 text-teal-800/60"
        >
          روایت‌ها با رضایت افراد بهبودیافته و به‌صورت کاملاً ناشناس ثبت شده‌اند؛
          نام، تصویر و اطلاعات هویتی هیچ موکلی منتشر نمی‌شود.
        </motion.p>
      </div>
    </section>
  );
}
