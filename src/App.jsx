import React from 'react';
import Header from './components/Header';
import HeroVideoScrub from './components/HeroVideoScrub';
import TrustBand from './components/TrustBand';
import PremiumServices from './components/PremiumServices';
import PremiumGallery from './components/PremiumGallery';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <>
      <Header />
      <HeroVideoScrub />
      <TrustBand />
      <PremiumServices />
      <PremiumGallery />
      <ContactForm />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
