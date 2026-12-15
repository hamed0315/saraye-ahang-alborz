'use client';

import { motion } from 'motion/react';
import { Award, Leaf } from 'lucide-react';
import { aboutImages, stats } from '@/app/data/site';
import { fadeUp, scaleIn, staggerParent, viewportOnce } from '@/app/lib/animations';

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-2">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative"
        >
          <motion.div variants={scaleIn} className="relative overflow-hidden rounded-[2.5rem] shadow-lifted">
            <img
              src={aboutImages.main}
              alt="محیط آرام و طبیعی سرای آهنگ البرز"
              className="h-[420px] w-full object-cover"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            variants={scaleIn}
            className="glass-card absolute -bottom-8 right-6 flex items-center gap-4 px-6 py-5 sm:right-10"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
              <Leaf className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-bold text-teal-950">دسترسی به طبیعت البرز</p>
              <p className="text-xs text-teal-700">آرامشی که درمان را سریع‌تر می‌کند</p>
            </div>
          </motion.div>

          <motion.div
            variants={scaleIn}
            className="glass-card absolute -top-6 left-4 hidden items-center gap-3 px-5 py-4 sm:flex"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
              <Award className="h-5 w-5" />
            </span>
            <p className="text-xs font-bold leading-5 text-teal-950">
              مجهز به استانداردهای
              <br />
              وزارت بهداشت
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.span variants={fadeUp} className="eyebrow">
            درباره سرای آهنگ البرز
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-balance mt-5 text-3xl font-extrabold leading-[1.4] text-teal-950 sm:text-4xl"
          >
            خانه‌ای آرام در دامنه البرز، برای ساختن دوباره‌ی زندگی
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-6 leading-8 text-teal-900/75">
            سرای آهنگ البرز یک مرکز تخصصی درمان، بازتوانی و پیشگیری از بازگشت
            اعتیاد در استان البرز است. ما باور داریم بهبودی تنها با دارو
            اتفاق نمی‌افتد؛ ترکیبی از درمان پزشکی، روان‌درمانی، بازسازی جسم و
            همراهی گرم خانواده است که زندگی را دوباره معنا می‌کند.
          </motion.p>

          <motion.p variants={fadeUp} className="mt-4 leading-8 text-teal-900/75">
            محوطه‌ی سرسبز ما در دامنه‌های آرام البرز، با فضای سبز گسترده،
            اتاق‌های تمیز و خصوصی و برنامه‌ی روزانه‌ی منظم، فضایی امن و دور
            از تنش فراهم کرده تا موکلان ما با حرمت و آرامش کامل بر مسیر
            درمان تمرکز کنند.
          </motion.p>

          <motion.dl
            variants={staggerParent}
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                className="glass-card px-4 py-5 text-center"
              >
                <dt className="order-2 mt-1 block text-xs font-medium text-teal-700">
                  {stat.label}
                </dt>
                <dd className="order-1 text-2xl font-extrabold text-teal-800">
                  {stat.value}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>
      </div>
    </section>
  );
}
