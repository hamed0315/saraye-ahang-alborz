
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  ChevronLeft,
  Clock,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import { cities, getCity } from '@/app/data/cities';
import { programs, site } from '@/app/data/site';

const SITE_URL = 'https://sarayahangalborz.ir';

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const data = getCity(city);
  if (!data) return {};
  const url = `${SITE_URL}/komp-tark-etiyad/${data.slug}/`;
  return {
    title: data.title,
    description: data.description,
    keywords: data.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'fa_IR',
      url,
      siteName: 'سرای آهنگ البرز',
      title: `${data.title} | سرای آهنگ البرز`,
      description: data.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${data.title} | سرای آهنگ البرز`,
      description: data.description,
    },
  };
}

const trustPoints = [
  { icon: ShieldCheck, text: 'دارای مجوز رسمی از سازمان بهزیستی' },
  { icon: Users, text: 'مرکز تخصصی ویژه آقایان' },
  { icon: Clock, text: 'پذیرش و مشاوره ۲۴ ساعته، ۷ روز هفته' },
  { icon: HeartHandshake, text: 'برنامه فردمحور و مشارکت خانواده' },
  { icon: CheckCircle2, text: 'پیگیری پس از ترخیص برای تثبیت بهبودی' },
];

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const data = getCity(city);
  if (!data) notFound();

  const url = `${SITE_URL}/komp-tark-etiyad/${data.slug}/`;
  const otherCities = cities.filter((c) => c.slug !== data.slug);
  const waLink = `https://wa.me/989120302246?text=${encodeURIComponent(
    `سلام، برای ترک اعتیاد در ${data.name} راهنمایی می‌خواهم. (سرای آهنگ البرز)`
  )}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    name: `سرای آهنگ البرز — پذیرش از ${data.name}`,
    description: data.description,
    url,
    telephone: '+989120302246',
    medicalSpecialty: 'AddictionMedicine',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'شهر گرمدره، پلیکان، کوچه گل محمدی، بزرگراه شهید لشگری (جاده مخصوص کرج)، پلاک ۵، طبقه همکف',
      addressLocality: 'گرمدره، کرج',
      addressRegion: 'استان البرز',
      postalCode: '3164815143',
      addressCountry: 'IR',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 35.7636, longitude: 50.9464 },
    hasMap: 'https://maps.google.com/?q=Garmdareh+Karaj+Shahid+Lashgari+Highway',
    areaServed: [
      { '@type': 'City', name: data.name },
      ...data.nearby.map((n) => ({ '@type': 'City', name: n })),
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'صفحه اصلی', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: `کمپ ترک اعتیاد ${data.name}`, item: url },
    ],
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F7F5EF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <Navbar />

      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-[#8FB996]/20 blur-3xl" />
          <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-[#1F4D3A]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <nav
            aria-label="breadcrumb"
            className="mb-6 flex items-center justify-center gap-1 text-xs text-[#5B7267]"
          >
            <Link href="/" className="transition hover:text-[#2F7A5E]">
              صفحه اصلی
            </Link>
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="font-medium text-[#2F7A5E]">کمپ ترک اعتیاد {data.name}</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#1F4D3A]/10 bg-white/70 px-4 py-2 text-xs font-medium text-[#1F4D3A] shadow-sm backdrop-blur md:text-sm">
            <ShieldCheck className="h-4 w-4 text-[#8FB996]" />
            <span>دارای مجوز رسمی سازمان بهزیستی — ویژه آقایان</span>
          </span>

          <h1 className="mt-6 text-balance text-3xl font-extrabold leading-[1.35] tracking-tight text-[#123D2E] md:text-5xl md:leading-[1.3]">
            {data.h1}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#3E5B4F] md:text-lg">
            {data.lead}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${site.phoneDial}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2F7A5E] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#2F7A5E]/20 transition hover:bg-[#25644D] sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              <span>تماس فوری با پذیرش</span>
              <span dir="ltr" className="font-sans">
                {site.phone}
              </span>
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#2F7A5E]/20 bg-white px-7 py-3.5 text-sm font-bold text-[#1F4D3A] shadow-sm transition hover:bg-[#F1F7F3] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              <span>مشاوره محرمانه در واتساپ</span>
            </a>
          </div>

          <p className="mt-6 text-xs leading-6 text-[#5B7267]">
            پذیرش ۲۴ ساعته | مشاوره محرمانه | محیط امن و آرام
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF6F1] px-4 py-2 text-xs font-bold text-[#2F7A5E]">
                <MapPin className="h-4 w-4" />
                کمپ ترک اعتیاد {data.name}
              </span>
              <h2 className="mt-5 text-2xl font-extrabold leading-[1.5] text-[#123D2E] md:text-3xl">
                چرا سرای آهنگ البرز برای ساکنان {data.name}؟
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-8 text-[#3E5B4F] md:text-base">
                {data.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {trustPoints.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-start gap-3 rounded-2xl border border-[#1F4D3A]/10 bg-[#F7F5EF] p-4"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2F7A5E] shadow-sm">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium leading-7 text-[#123D2E]">
                      {item.text}
                    </span>
                  </div>
                );
              })}

              <div className="rounded-2xl border border-[#2F7A5E]/20 bg-[#EEF6F1] p-5">
                <h3 className="text-sm font-bold text-[#123D2E]">
                  چرا «مجوز بهزیستی» برای انتخاب کمپ مهم است؟
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-6 text-[#3E5B4F]">
                  <li>• فعالیت قانونی و تحت نظارت سازمان بهزیستی</li>
                  <li>• رعایت استانداردهای بهداشتی، ایمنی و فضای اقامتی</li>
                  <li>• اجرای برنامه‌های بازتوانی، مشاوره و پیگیری پس از ترخیص</li>
                  <li>• حفظ کرامت و محرمانگی اطلاعات مراجعان</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5EF] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#1F4D3A]/10 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-xl font-extrabold text-[#123D2E]">
                مسیر دسترسی از {data.name}
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#3E5B4F]">
                {data.access.map((a, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#2F7A5E]" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-[#F7F5EF] p-4 text-xs leading-7 text-[#3E5B4F]">
                <span className="font-bold text-[#123D2E]">آدرس مرکز:</span> {site.address}
              </div>
            </div>

            <div className="rounded-3xl border border-[#1F4D3A]/10 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-xl font-extrabold text-[#123D2E]">
                مناطق و محلات تحت پوشش
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#3E5B4F]">
                پذیرش آقایان از {data.name} و مناطق اطراف انجام می‌شود. اگر محله شما در لیست
                زیر نیست، برای هماهنگی تماس بگیرید.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {data.neighborhoods.map((n) => (
                  <span
                    key={n}
                    className="rounded-full border border-[#1F4D3A]/10 bg-[#F7F5EF] px-3 py-1.5 text-xs font-medium text-[#1F4D3A]"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-[#1F4D3A]/10 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-xl font-extrabold text-[#123D2E]">
              برنامه‌های درمانی و بازتوانی
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#3E5B4F]">
              برنامه‌های مرکز بر پایه ارزیابی فردی و پروتکل مراکز اقامتی میان‌مدت سازمان بهزیستی
              تنظیم می‌شود:
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {programs.map((p) => (
                <li
                  key={p.title}
                  className="flex items-start gap-2 text-sm leading-7 text-[#3E5B4F]"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#2F7A5E]" />
                  <span>{p.title}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/#programs"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#2F7A5E]/20 bg-[#EEF6F1] px-5 py-2.5 text-xs font-bold text-[#2F7A5E] transition hover:bg-[#E1EFE7]"
            >
              مشاهده جزئیات برنامه‌ها در صفحه اصلی
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF6F1] px-4 py-2 text-xs font-bold text-[#2F7A5E]">
              سوالات متداول
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-[1.5] text-[#123D2E] md:text-3xl">
              پرسش‌های رایج ساکنان {data.name}
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {data.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#1F4D3A]/10 bg-[#F7F5EF] p-5 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#123D2E] [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-lg font-bold text-[#2F7A5E] shadow-sm transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-[#3E5B4F]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5EF] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-xl font-extrabold text-[#123D2E]">
            سایر مناطق تحت پوشش
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-[#1F4D3A]/10 bg-white px-4 py-2 text-xs font-bold text-[#1F4D3A] shadow-sm transition hover:border-[#2F7A5E]/40 hover:text-[#2F7A5E]"
            >
              صفحه اصلی — کرج و البرز
            </Link>
            {otherCities.map((c) => (
              <Link
                key={c.slug}
                href={`/komp-tark-etiyad/${c.slug}/`}
                className="rounded-full border border-[#1F4D3A]/10 bg-white px-4 py-2 text-xs font-bold text-[#1F4D3A] shadow-sm transition hover:border-[#2F7A5E]/40 hover:text-[#2F7A5E]"
              >
                کمپ ترک اعتیاد {c.name}
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-gradient-to-l from-[#2F7A5E] to-[#25644D] p-8 text-center text-white shadow-lifted">
            <h2 className="text-xl font-extrabold md:text-2xl">آماده شروع دوباره هستید؟</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/85">
              مشاوره اولیه کاملاً محرمانه و رایگان است. همین حالا تماس بگیرید تا درباره شرایط
              پذیرش از {data.name} راهنمایی‌تان کنیم.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${site.phoneDial}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#25644D] shadow transition hover:bg-[#F1F7F3]"
              >
                <Phone className="h-4 w-4" />
                <span dir="ltr">{site.phone}</span>
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                گفتگو در واتساپ
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
