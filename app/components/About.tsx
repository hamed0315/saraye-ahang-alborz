
'use client';

import { motion } from 'motion/react';
import { Award, ShieldCheck, Users, HeartHandshake } from 'lucide-react';
import { site, stats } from '@/app/data/site';

const statIcons = [Award, Users, HeartHandshake, ShieldCheck];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF6F1] px-4 py-2 text-xs font-bold text-[#2F7A5E]">
              <ShieldCheck className="h-4 w-4" />
              درباره سرای آهنگ البرز
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.4] text-[#123D2E] md:text-4xl">
              محیطی امن و استاندارد برای بازگشت به زندگی
            </h2>
            <p className="mt-5 text-base leading-8 text-[#3E5B4F]">
              {site.name} یک مرکز اقامتی میان‌مدت ترک اعتیاد ویژه آقایان است که با مجوز رسمی از سازمان بهزیستی
              فعالیت می‌کند. ما باور داریم اعتیاد یک بیماری قابل درمان است و هر فرد شایسته شروع دوباره است.
              برنامه‌های ما بر پایه ارزیابی فردی، روان‌درمانی، آموزش مهارت‌های زندگی، مشارکت خانواده و پیگیری
              پس از ترخیص طراحی شده است.
            </p>

            <ul className="mt-7 space-y-3 text-sm leading-7 text-[#3E5B4F]">
              <li className="flex items-start gap-3">
                <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#2F7A5E]" />
                <span>دارای مجوز رسمی از سازمان بهزیستی و فعالیت تحت نظارت این سازمان</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="mt-1 h-5 w-5 shrink-0 text-[#2F7A5E]" />
                <span>مرکز تخصصی ویژه آقایان با فضای امن، خصوصی و محرمانه</span>
              </li>
              <li className="flex items-start gap-3">
                <HeartHandshake className="mt-1 h-5 w-5 shrink-0 text-[#2F7A5E]" />
                <span>همراهی خانواده و برنامه پیگیری پس از ترخیص برای تثبیت بهبودی</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => {
              const Icon = statIcons[index % statIcons.length];
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#1F4D3A]/10 bg-[#F7F5EF] p-5 text-center shadow-sm"
                >
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2F7A5E] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-xl font-extrabold text-[#123D2E]">{stat.value}</div>
                  <div className="mt-1 text-xs font-medium leading-6 text-[#5B7267]">{stat.label}</div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
