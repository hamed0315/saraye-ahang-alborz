
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { site, faqs } from '@/app/data/site';

const SITE_URL = 'https://sarayahangalborz.ir';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'کمپ ترک اعتیاد آقایان در کرج (گرمدره) با مجوز بهزیستی | سرای آهنگ البرز',
    template: '%s | سرای آهنگ البرز',
  },
  description:
    'کمپ ترک اعتیاد آقایان در کرج و البرز (گرمدره، نزدیک فردیس، شهر قدس و جاده مخصوص لشگری) با مجوز رسمی سازمان بهزیستی. مشاوره محرمانه و پذیرش ۲۴ ساعته: 09120302246',
  keywords: [
    'کمپ ترک اعتیاد کرج',
    'کمپ ترک اعتیاد آقایان کرج',
    'کمپ ترک اعتیاد البرز',
    'مرکز ترک اعتیاد کرج',
    'کمپ ترک اعتیاد گرمدره',
    'کمپ ترک اعتیاد فردیس',
    'کمپ ترک اعتیاد شهر قدس',
    'کمپ ترک اعتیاد جاده مخصوص کرج',
    'کمپ ترک اعتیاد جاده لشگری',
    'کمپ ترک اعتیاد کلاک',
    'کمپ ترک اعتیاد چمران',
    'مرکز اقامتی میان مدت ترک اعتیاد کرج',
    'ترک اعتیاد با مجوز بهزیستی در کرج',
    'بهترین کمپ ترک اعتیاد کرج',
    'سرای آهنگ البرز',
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: SITE_URL,
    siteName: 'سرای آهنگ البرز',
    title: 'کمپ ترک اعتیاد آقایان در کرج (گرمدره) با مجوز بهزیستی | سرای آهنگ البرز',
    description:
      'مرکز تخصصی درمان و بازتوانی اعتیاد ویژه آقایان در گرمدره کرج، با مجوز رسمی سازمان بهزیستی. پذیرش ۲۴ ساعته و مشاوره محرمانه: 09120302246',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'کمپ ترک اعتیاد آقایان در کرج با مجوز بهزیستی | سرای آهنگ البرز',
    description: 'مرکز تخصصی ترک اعتیاد آقایان در کرج و البرز — مشاوره محرمانه: 09120302246',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1F4D3A',
};

const areaList = [
  'کرج',
  'گرمدره',
  'فردیس',
  'شهر قدس',
  'کلاک',
  'چمران',
  'جاده مخصوص کرج',
  'بزرگراه شهید لشگری',
  'محمدشهر',
  'ماهدشت',
  'کمال‌شهر',
  'مهرشهر',
  'عظیمیه',
  'باغستان',
  'گوهردشت',
  'شهریار',
  'استان البرز',
  'تهران',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: 'سرای آهنگ البرز',
  alternateName: 'کمپ ترک اعتیاد سرای آهنگ البرز',
  description:
    'مرکز اقامتی میان‌مدت ترک اعتیاد و بازتوانی ویژه آقایان با مجوز رسمی سازمان بهزیستی در گرمدره کرج.',
  url: SITE_URL,
  telephone: '+989120302246',
  priceRange: '$$',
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
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 35.7636,
    longitude: 50.9464,
  },
  hasMap: 'https://maps.google.com/?q=Garmdareh+Karaj+Shahid+Lashgari+Highway',
  areaServed: areaList.map((area) => ({
    '@type': 'City',
    name: area,
  })),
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
  availableService: [
    { '@type': 'MedicalTherapy', name: 'ارزیابی اولیه و هماهنگی سم‌زدایی' },
    { '@type': 'MedicalTherapy', name: 'روان‌درمانی فردی و گروهی' },
    { '@type': 'MedicalTherapy', name: 'خانواده‌درمانی' },
    { '@type': 'MedicalTherapy', name: 'مهارت‌های زندگی و کاردرمانی' },
    { '@type': 'MedicalTherapy', name: 'پیشگیری از بازگشت' },
    { '@type': 'MedicalTherapy', name: 'پیگیری پس از درمان' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+989120302246',
    contactType: 'پذیرش و مشاوره ۲۴ ساعته',
    availableLanguage: 'Persian',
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
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
