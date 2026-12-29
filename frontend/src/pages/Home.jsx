import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar.jsx';
import Footer from '../components/common/Footer.jsx';
import HeroSection from '../components/home/HeroSection.jsx';
import PopularPackages from '../components/home/PopularPackages.jsx';
import WhyChooseUs from '../components/home/WhyChooseUs.jsx';
import AboutSection from '../components/home/AboutSection.jsx';
import GallerySection from '../components/home/GallerySection.jsx';
import ContactSection from '../components/home/ContactSection.jsx';

export default function Home() {
  const { hash } = useLocation();

  // scroll to section when arriving via /#section links
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) {
      const t = setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
      return () => clearTimeout(t);
    }
  }, [hash]);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PopularPackages />
        <WhyChooseUs />
        <AboutSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
