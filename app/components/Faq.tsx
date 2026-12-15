'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Minus, Plus } from 'lucide-react';
import { faqs } from '@/app/data/site';
import { fadeUp, staggerParent, viewportOnce } from '@/app/lib/animations';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24">
      <div className="section-shell grid gap-12 lg:grid-cols-[2fr_3fr]">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.span variants={fadeUp} className="eyebrow">
            سوالات متداول
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-balance mt-5 text-3xl font-extrabold leading-[1.4] text-teal-950 sm:text-4xl"
          >
            پاسخ پرسش‌هایی که ذهن شما را درگیر می‌کند
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 leading-8 text-teal-900/70">
            اگر پاسخ سوال‌تان را پیدا نکردید، همین حالا با ما تماس بگیرید؛
            مشاوره‌ی اولیه کاملاً رایگان و محرمانه است.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="glass-card mt-8 flex items-start gap-4 p-6"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
              <HelpCircle className="h-6 w-6" />
            </span>
            <p className="text-sm leading-7 text-teal-900/80">
              پرسیدن سوال، اولین قدمِ درمان است. هیچ سوالی کوچک یا
              خجالت‌آور نیست — ما اینجا هستیم تا شنیدن.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-4"
        >
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <motion.div
                key={faq.question}
                variants={fadeUp}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  open
                    ? 'border-teal-200 bg-white/85 shadow-soft backdrop-blur'
                    : 'border-teal-100/80 bg-white/50'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-right"
                >
                  <span className="text-[15px] font-bold leading-7 text-teal-950">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                      open
                        ? 'bg-teal-600 text-white'
                        : 'bg-teal-100 text-teal-700'
                    }`}
                  >
                    {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <p className="px-6 pb-6 text-sm leading-8 text-teal-900/75">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
