import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Services from './components/Services';
import Differentiators from './components/Differentiators';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import VirtualAssistant from './components/VirtualAssistant';
import LGPDConsent from './components/LGPDConsent';
import { AppointmentProvider } from './contexts/AppointmentContext';
import AppointmentModal from './components/AppointmentModal';
import { AdminProvider } from './contexts/AdminContext';
import AdminPanel from './components/AdminPanel';
import { LawyerProvider } from './contexts/LawyerContext';

const App: React.FC = () => {
  return (
    <AdminProvider>
      <LawyerProvider>
        <AppointmentProvider>
          <div className="min-h-screen flex flex-col font-sans">
            <Header />
            
            <main className="flex-grow">
              <Hero />
              <About />
              <PracticeAreas />
              <Services />
              <Differentiators />
              <Testimonials />
              <FAQ />
              <Blog />
              <ContactForm />
            </main>

            <Footer />
            <VirtualAssistant />
            <LGPDConsent />
            <AppointmentModal />
            <AdminPanel />
          </div>
        </AppointmentProvider>
      </LawyerProvider>
    </AdminProvider>
  );
};

export default App;