'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  Loader2,
  Lock,
  MapPin,
  Phone,
  Send,
  Clock,
} from 'lucide-react';
import { getSupabase } from '@/app/lib/supabase';
import { reasons, site } from '@/app/data/site';
import {
  fadeUp,
  staggerParent,
  viewportOnce,
} from '@/app/lib/animations';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputClass =
  'w-full rounded-2xl border border-teal-200/80 bg-white/80 px-5 py-3.5 text-[15px] text-teal-950 placeholder:text-teal-800/40 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const fullName = String(data.get('fullName') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const reason = String(data.get('reason') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (fullName.length < 2 || !/^[\d+\-\s()]{8,20}$/.test(phone) || message.length < 5) {
      setStatus('error');
      setErrorMsg('لطفاً نام، شماره تماس معتبر و توضیح کوتاهی از درخواست خود را وارد کنید.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const supabase = getSupabase();
    if (!supabase) {
      setStatus('error');
      setErrorMsg('ارتباط با سرور برقرار نشد. لطفاً تلفنی تماس بگیرید.');
      return;
    }

    const { error } = await supabase.from('consultation_requests').insert({
      full_name: fullName,
      phone,
      reason: reason || null,
      message,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('ارسال پیام با مشکل مواجه شد. لطفاً دوباره تلاش کنید یا تلفنی تماس بگیرید.');
      return;
    }

    form.reset();
    setStatus('success');
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream-50 via-teal-50/80 to-sage-50" />

      <div className="section-shell">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            فرم مشاوره و پذیرش محرمانه
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-balance mt-5 text-3xl font-extrabold leading-[1.4] text-teal-950 sm:text-4xl"
          >
            قدم اول، یک گفت‌وگوی محرمانه است
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 leading-8 text-teal-900/70">
            فرم زیر را پر کنید؛ کارشناسان ما در کمتر از چند ساعت با شما تماس
            می‌گیرند. اطلاعات شما نزد ما امانت است و هرگز با هیچ‌کس به اشتراک
            گذاشته نمی‌شود.
          </motion.p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[3fr_2fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="glass-card relative overflow-hidden p-8 sm:p-10"
          >
            <div
              aria-hidden
              className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-teal-100/70 blur-3xl"
            />

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sage-100 text-sage-600">
                    <CheckCircle2 className="h-10 w-10" />
                  </span>
                  <h3 className="mt-6 text-2xl font-extrabold text-teal-950">
                    درخواست شما ثبت شد
                  </h3>
                  <p className="mt-3 max-w-md leading-8 text-teal-900/70">
                    سپاس از اعتماد شما. کارشناسان ما به‌زودی و با رعایت کامل
                    محرمانگی با شما تماس می‌گیرند. اگر فوریت دارد، همین حالا
                    تماس بگیرید.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-8 rounded-full border border-teal-300 px-6 py-3 text-sm font-bold text-teal-800 transition hover:bg-teal-50"
                  >
                    ارسال درخواست جدید
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="mb-2 block text-sm font-bold text-teal-900">
                        نام و نام خانوادگی <span className="text-teal-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        placeholder="مثلاً: علی محمدی"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-bold text-teal-900">
                        شماره تماس <span className="text-teal-600">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        required
                        placeholder="0912 345 6789"
                        className={`${inputClass} text-left`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="reason" className="mb-2 block text-sm font-bold text-teal-900">
                      موضوع درخواست
                    </label>
                    <select id="reason" name="reason" className={inputClass} defaultValue={reasons[0]}>
                      {reasons.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-bold text-teal-900">
                      توضیحات <span className="text-teal-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="در چند جمله، وضعیت و نوع کمکی که نیاز دارید را بنویسید..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="rounded-2xl bg-red-50 px-5 py-3.5 text-sm font-semibold text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-teal-600 to-teal-500 px-8 py-4 text-base font-bold text-white shadow-lifted transition hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        در حال ارسال...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        ارسال درخواست مشاوره
                      </>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-2 text-center text-xs text-teal-800/70">
                    <Lock className="h-4 w-4" />
                    اطلاعات شما کاملاً محرمانه و رمزنگاری‌شده ذخیره می‌شود.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-5"
          >
            <motion.a
              variants={fadeUp}
              href={`tel:${site.emergencyDial}`}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 to-teal-600 p-8 text-white shadow-lifted transition hover:-translate-y-1"
            >
              <div
                aria-hidden
                className="animate-breathe absolute -left-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-2xl"
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <Phone className="h-6 w-6" />
              </span>
              <p className="mt-5 text-sm font-medium text-teal-100">
                خط ویژه پذیرش ۲۴ ساعته
              </p>
              <p className="mt-1 text-2xl font-extrabold tracking-wide" dir="ltr">
                {site.emergency}
              </p>
              <p className="mt-3 text-xs leading-6 text-teal-100/85">
                در بحران، بی‌درنگ تماس بگیرید؛ پاسخگو هستیم.
              </p>
            </motion.a>

            <motion.div variants={fadeUp} className="glass-card flex items-start gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-bold text-teal-950">آدرس مرکز</p>
                <p className="mt-1.5 text-sm leading-7 text-teal-900/70">{site.address}</p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="glass-card flex items-start gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                <Clock className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-bold text-teal-950">ساعات پاسخگویی</p>
                <p className="mt-1.5 text-sm leading-7 text-teal-900/70">{site.hours}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
