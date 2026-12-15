
import { MapPin, Navigation } from 'lucide-react';

const areas = [
  {
    title: 'گرمدره و پلیکان (موقعیت مرکز)',
    desc: 'دسترسی مستقیم از بزرگراه شهید لشگری (جاده مخصوص کرج)، مناسب ساکنان گرمدره و غرب کرج.',
  },
  {
    title: 'فردیس و شهرک‌های آن',
    desc: 'فاصله کوتاه از فردیس (فاز ۱ تا ۱۱، شهرک ناز و بلوار امام) تا مرکز؛ پذیرش ۲۴ ساعته.',
  },
  {
    title: 'شهر قدس، وردآورد و اندیشه',
    desc: 'مسیر سریع از شهر قدس و وردآورد از طریق جاده مخصوص؛ هماهنگی پذیرش در همان روز.',
  },
  {
    title: 'کلاک، خرم‌دشت، ارم و چمران',
    desc: 'پوشش کامل مناطق کلاک و چمران کرج برای مشاوره و پذیرش ویژه آقایان.',
  },
  {
    title: 'جاده مخصوص کرج و شهید لشگری',
    desc: 'موقعیت مرکز در نزدیکی بزرگراه شهید لشگری، مناسب مراجعان کرج، البرز و غرب تهران.',
  },
  {
    title: 'مهرشهر، عظیمیه، باغستان و گوهردشت',
    desc: 'پذیرش مراجعان از تمام محلات کرج با حفظ کامل محرمانگی و امکان مشاوره تلفنی.',
  },
  {
    title: 'محمدشهر، ماهدشت و کمال‌شهر',
    desc: 'هماهنگی پذیرش از جنوب و غرب کرج با مشاوره اولیه محرمانه.',
  },
  {
    title: 'شهریار، ملارد و استان تهران',
    desc: 'پذیرش از غرب تهران و شهریار؛ برای هماهنگی اعزام و پذیرش تماس بگیرید.',
  },
];

export default function LocalAreas() {
  return (
    <section id="areas" className="bg-[#F7F5EF] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#2F7A5E] shadow-sm">
            <Navigation className="h-4 w-4" />
            محدوده خدمات و پذیرش
          </span>
          <h2 className="mt-5 text-2xl font-extrabold leading-[1.5] text-[#123D2E] md:text-3xl">
            کمپ ترک اعتیاد آقایان در کرج و البرز — پذیرش از تمام مناطق
          </h2>
          <p className="mt-4 text-sm leading-8 text-[#3E5B4F] md:text-base">
            سرای آهنگ البرز در گرمدره کرج، نزدیک بزرگراه شهید لشگری (جاده مخصوص کرج)، پذیرای آقایان از کرج،
            فردیس، شهر قدس، کلاک، چمران، محمدشهر و غرب تهران است. برای هماهنگی پذیرش یا مشاوره محرمانه تماس
            بگیرید.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((area) => (
            <div
              key={area.title}
              className="rounded-2xl border border-[#1F4D3A]/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF6F1] text-[#2F7A5E]">
                <MapPin className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold leading-6 text-[#123D2E]">{area.title}</h3>
              <p className="mt-2 text-xs leading-6 text-[#5B7267]">{area.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-[#5B7267]">
          آدرس مرکز: گرمدره، پلیکان، کوچه گل محمدی، بزرگراه شهید لشگری (جاده مخصوص کرج)، پلاک ۵ — کدپستی
          ۳۱۶۴۸۱۵۱۴۳ | تلفن پذیرش ۲۴ ساعته:{' '}
          <a dir="ltr" href="tel:+989120302246" className="font-bold text-[#2F7A5E]">
            09120302246
          </a>
        </p>
      </div>
    </section>
  );
}
