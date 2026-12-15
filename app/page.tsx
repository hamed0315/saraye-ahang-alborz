
import Navbar from '@/app/components/Navbar';
import Hero from '@/app/components/Hero';
import About from '@/app/components/About';
import Programs from '@/app/components/Programs';
import Facilities from '@/app/components/Facilities';
import LocalAreas from '@/app/components/LocalAreas';
import Testimonials from '@/app/components/Testimonials';
import Faq from '@/app/components/Faq';
import Contact from '@/app/components/Contact';
import Footer from '@/app/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Facilities />
      <LocalAreas />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
