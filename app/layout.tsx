import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://saraye-ahang-alborz.ir'),
  title: {
    default: 'سرای آهنگ البرز | کمپ ترک اعتیاد و مرکز درمان تخصصی اعتیاد در البرز',
    template: '%s | سرای آهنگ البرز',
  },
  description:
    'کمپ ترک اعتیاد سرای آهنگ البرز؛ مرکز تخصصی درمان و بازتوانی اعتیاد در استان البرز با پذیرش ۲۴ ساعته، سم‌زدایی پزشکی، روان‌درمانی فردی و گروهی، خانواده‌درمانی و محیطی امن، خصوصی و محرمانه.',
  keywords: [
    'کمپ ترک اعتیاد سرای آهنگ البرز',
    'کمپ ترک اعتیاد البرز',
    'مرکز درمان اعتیاد کرج',
    'سم‌زدایی پزشکی',
    'ترک اعتیاد',
    'بازتوانی اعتیاد',
    'کلینیک ترک اعتیاد البرز',
    'درمان اعتیاد در کرج',
  ],
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    siteName: 'سرای آهنگ البرز',
    title: 'سرای آهنگ البرز | کمپ تخصصی ترک اعتیاد و بازتوانی در البرز',
    description:
      'تولدی دوباره؛ با تیم پزشکی و روانشناسی مجرب، در محیطی آرام، امن و کاملاً محرمانه در دامنه‌های البرز. پذیرش ۲۴ ساعته.',
    images: [
      {
        url: 'https://images.pexels.com/photos/31413201/pexels-photo-31413201.jpeg?auto=compress&cs=tinysrgb&w=1200',
        width: 1200,
        height: 630,
        alt: 'طبیعت آرام دامنه‌های البرز',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'سرای آهنگ البرز | کمپ تخصصی ترک اعتیاد',
    description:
      'مرکز درمان اعتیاد و بازتوانی در البرز — پذیرش ۲۴ ساعته، مشاوره محرمانه رایگان.',
    images: [
      'https://images.pexels.com/photos/31413201/pexels-photo-31413201.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1e4344',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
