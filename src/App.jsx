import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import BookingForm from './components/BookingForm';
import Reviews from './components/Reviews';
import LocationFooter from './components/LocationFooter';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { SERVICES } from './data/business';

export default function App() {
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0F172A] overflow-x-hidden">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <Services onSelectService={setSelectedService} />
          <WhyUs />
          <BookingForm selectedService={selectedService} />
          <Reviews />
        </main>
        <LocationFooter />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
