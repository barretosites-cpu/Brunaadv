import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { useAppointment } from '../contexts/AppointmentContext';

const Hero: React.FC = () => {
  const { openAppointment } = useAppointment();

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop" 
          alt="Escritório de advocacia elegante" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-900/80"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="animate-fade-in-up">
          <h2 className="text-gold-500 tracking-[0.2em] uppercase text-sm md:text-base mb-4 font-bold">
            Excelência Jurídica & Ética
          </h2>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-tight mb-6">
            Defendendo seus direitos <br />
            com <span className="text-gold-500 italic">dedicação</span> absoluta.
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Atendimento especializado nas principais áreas do Direito com foco em resultados e transparência.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button 
              onClick={openAppointment}
              className="bg-gold-600 hover:bg-gold-500 text-white px-8 py-4 rounded-sm font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-gold-500/20"
            >
              <Calendar size={20} />
              Agendar Consulta
            </button>
            <a 
              href="https://wa.me/5511993606594" 
              target="_blank"
              rel="noopener noreferrer" 
              className="border border-white hover:bg-white hover:text-navy-900 text-white px-8 py-4 rounded-sm font-bold text-lg transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Fale pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;