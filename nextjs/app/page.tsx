import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import StylesShowcase from '@/components/sections/StylesShowcase';
import PressOns from '@/components/sections/PressOns';
import Gallery from '@/components/sections/Gallery';
import Services from '@/components/sections/Services';
import Reviews from '@/components/sections/Reviews';
import Faq from '@/components/sections/Faq';
import Booking from '@/components/sections/Booking';

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <StylesShowcase />
        <PressOns />
        <Gallery />
        <Services />
        <Reviews />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
