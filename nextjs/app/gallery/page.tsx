import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GalleryPageClient from '@/components/sections/GalleryPageClient';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: `Gallery — ${SITE.fullName}`,
  description:
    'Explore photos and video reels of gel extensions, chrome & cat-eye finishes, bridal sets, and custom press-on nails by Buttery Nails by Tinal.',
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <GalleryPageClient />
      </main>
      <Footer />
    </>
  );
}
