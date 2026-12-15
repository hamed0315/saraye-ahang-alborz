
'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, MapPin, Phone, Send, ShieldCheck } from 'lucide-react';
import { reasons, site } from '@/app/data/site';
import { getSupabase } from '@/app/lib/supabase';

const WHATSAPP_NUMBER = site.phoneDial.replace(/[^0-9]/g, '');

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState(reasons[0] ?? '');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [waLink, setWaLink] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    const text = [
      'درخواست مشاوره محرمانه - سرای آهنگ البرز',
      `نام: ${name}`,
      `شماره تماس: ${phone}`,
      `موضوع: ${reason}`,
      `توضیحات: ${message}`,
    ].join('\n');

    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setWaLink(link);

    try {
      const supabase = getSupabase();
      if (supabase) {
        await supabase.from('consultation_requests').insert({
          name,
          phone,
          reason,
          message,
        });
      }
    } catch {
      // اگر Supabase تنظیم نبود یا خطا داد، از مسیر واتساپ ادامه می‌دهیم
    }

    window.open(link, '_blank', 'noopener,noreferrer');
    setStatus('success');
  };

  return (
    <section id="contact" className="bg-cream-50 py-20 md:py-28">
      <div className="section-shell">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700">
            فرم مشاوره و پذیرش محرمانه
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-[1.4] text-teal-950 md:text-4xl">
            قدم اول، یک گفت‌وگوی محرمانه است
          </h2>
          <p className="mt-4 text-sm leading-8 text-teal-800/80 md:text-base">
            فرم زیر را پر کنید؛ کارشناسان ما در کمتر از چند ساعت با شما تماس می‌گیرند. اطلاعات شما نزد ما امانت
            است و هرگز با هیچ‌کس به اشتراک گذاشته نمی‌شود.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-2"
          >
            <a
              href={`tel:${site.phoneDial}`}
              className="block rounded-3xl bg-gradient-to-br from-teal-700 to-teal-800 p-6 text-white shadow-lifted transition hover:-translate-y-0.5"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-medium text-teal-100">خط ویژه پذیرش ۲۴ ساعته</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                  <Phone className="h-5 w-5" />
                </span>
              </div>
              <div dir="ltr" className="text-2xl font-extrabold tracking-wider md:text-3xl">
                {site.phone}
              </div>
              <p className="mt-4 text-xs leading-6 text-teal-100/80">
                در بحران، بی‌درنگ تماس بگیرید؛ پاسخگو هستیم.
              </p>
            </a>

            <div className="rounded-3xl border border-teal-100 bg-white p-6 shadow-soft">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-teal-950">آدرس مرکز</h3>
                  <p className="mt-2 text-xs leading-7 text-teal-800/80">{site.address}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-white p-6 shadow-soft">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-teal-950">ساعات پاسخگویی</h3>
                  <p className="mt-2 text-xs leading-7 text-teal-800/80">{site.hours}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl border border-teal-100 bg-white p-6 shadow-soft md:p-8 lg:col-span-3"
          >
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-teal-950">درخواست شما آماده ارسال است</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-teal-800/80">
                  پنجره واتساپ باز شده است؛ برای تکمیل ارسال محرمانه، دکمه ارسال در واتساپ را بزنید. اگر باز نشد،
                  روی دکمه زیر کلیک کنید یا مستقیم تماس بگیرید.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-teal-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
                  >
                    باز کردن واتساپ
                  </a>
                  <a
                    href={`tel:${site.phoneDial}`}
                    className="rounded-full border border-teal-200 px-6 py-3 text-sm font-bold text-teal-800"
                  >
                    تماس مستقیم
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="text-xs font-medium text-teal-700 underline"
                  >
                    ارسال درخواست جدید
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs font-bold text-teal-950">
                      نام و نام خانوادگی *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثلاً: علی محمدی"
                      className="w-full rounded-2xl border border-teal-100 bg-cream-50/50 px-4 py-3 text-sm text-teal-950 outline-none transition focus:border-teal-400 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-xs font-bold text-teal-950">
                      شماره تماس *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09120302246"
                      className="w-full rounded-2xl border border-teal-100 bg-cream-50/50 px-4 py-3 text-right text-sm text-teal-950 outline-none transition focus:border-teal-400 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reason" className="mb-2 block text-xs font-bold text-teal-950">
                    موضوع درخواست
                  </label>
                  <select
                    id="reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full rounded-2xl border border-teal-100 bg-cream-50/50 px-4 py-3 text-sm text-teal-950 outline-none transition focus:border-teal-400 focus:bg-white"
                  >
                    {reasons.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-xs font-bold text-teal-950">
                    توضیحات *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="در چند جمله، وضعیت و نوع کمکی که نیاز دارید را بنویسید..."
                    className="w-full resize-none rounded-2xl border border-teal-100 bg-cream-50/50 px-4 py-3 text-sm leading-7 text-teal-950 outline-none transition focus:border-teal-400 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-600 px-6 py-4 text-sm font-extrabold text-white shadow-soft transition hover:bg-teal-700 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === 'sending' ? 'در حال آماده‌سازی...' : 'ارسال درخواست مشاوره'}</span>
                </button>

                <p className="flex items-center justify-center gap-2 text-center text-[11px] text-teal-700/70">
                  <ShieldCheck className="h-4 w-4" />
                  اطلاعات شما کاملاً محرمانه باقی می‌ماند و مستقیم برای تیم پذیرش ارسال می‌شود.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
