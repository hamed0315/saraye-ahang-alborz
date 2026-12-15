
import { HeartPulse, MapPin, Phone, ShieldCheck, Clock } from 'lucide-react';
import { navLinks, site } from '@/app/data/site';

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-cream-50">
      <div className="section-shell py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sage-600 text-white">
                <HeartPulse className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <div>
                <div className="text-lg font-extrabold">{site.name}</div>
                <div className="text-xs text-teal-200">{site.tagline}</div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-8 text-teal-100/80">
              {site.name}، مرکز تخصصی درمان اعتیاد و بازتوانی ویژه آقایان با مجوز رسمی از سازمان بهزیستی
              در گرمدره کرج؛ محیطی امن، آرام و خصوصی برای شروع دوباره زندگی.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-medium text-teal-200">
              <ShieldCheck className="h-4 w-4 text-sage-400" />
              <span>محرمانگی کامل اطلاعات، پایبندی به کرامت انسانی</span>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-white">دسترسی سریع</h3>
            <ul className="space-y-3 text-sm text-teal-100/75">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-white">تماس اضطراری</h3>
            <a
              href={`tel:${site.phoneDial}`}
              className="flex items-center gap-3 rounded-2xl border border-teal-700/60 bg-teal-900/60 p-4 transition hover:border-sage-500"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-600 text-white">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[11px] text-teal-200">پذیرش ۲۴ ساعته</span>
                <span dir="ltr" className="block text-lg font-extrabold tracking-wide text-white">
                  {site.phone}
                </span>
              </span>
            </a>

            <div className="mt-5 space-y-3 text-xs leading-6 text-teal-100/75">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-400" />
                <span>{site.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-sage-400" />
                <span>{site.hours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-sage-400" />
                <span>
                  تلفن مرکز:{' '}
                  <a dir="ltr" href={`tel:${site.phoneDial}`} className="font-semibold text-white">
                    {site.phone}
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-teal-800/70 pt-6 text-xs text-teal-200/70 md:flex-row">
          <span>© ۱۴۰۴ {site.name} — تمامی حقوق محفوظ است.</span>
          <span>هر تماس، محرمانه باقی می‌ماند.</span>
        </div>
      </div>
    </footer>
  );
}
