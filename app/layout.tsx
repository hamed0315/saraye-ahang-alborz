import type { Metadata, Viewport } from 'next';
import './globals.css';
import { site, faqs } from '@/app/data/site';

const SITE_URL = 'https://sarayahangalborz.ir';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'سرای آهنگ البرز | کمپ ترک اعتیاد آقایان در کرج با مجوز بهزیستی',
    template: '%s | سرای آهنگ البرز',
  },
  description:
    'سرای آهنگ البرز؛ مرکز اقامتی میان‌مدت ترک اعتیاد ویژه آقایان با مجوز رسمی سازمان بهزیستی در گرمدره کرج. مشاوره محرمانه و پذیرش ۲۴ ساعته: 09120302246',
  keywords: [
    'کمپ ترک اعتیاد سرای آهنگ البرز',
    'کمپ ترک اعتیاد آقایان',
    'کمپ ترک اعتیاد البرز',
    'مرکز ترک اعتیاد کرج',
    'مرکز اقامتی میان مدت ترک اعتیاد',
    'ترک اعتیاد با مجوز بهزیستی',
    'کمپ ترک اعتیاد گرمدره',
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: SITE_URL,
    siteName: 'سرای آهنگ البرز',
    title: 'سرای آهنگ البرز | کمپ تخصصی ترک اعتیاد آقایان با مجوز بهزیستی',
    description: 'مرکز تخصصی درمان اعتیاد و بازتوانی ویژه آقایان در گرمدره کرج. پذیرش ۲۴ ساعته: 09120302246',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1F4D3A',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'LocalBusiness'],
  name: site.name,
  url: SITE_URL,
  telephone: '+989120302246',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'گرمدره، پلیکان، کوچه گل محمدی، بزرگراه شهید لشگری (جاده مخصوص کرج)، پلاک ۵',
    addressLocality: 'گرمدره، کرج',
    addressRegion: 'البرز',
    postalCode: '3164815143',
    addressCountry: 'IR',
  },
  areaServed: ['کرج', 'گرمدره', 'البرز', 'تهران'],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
