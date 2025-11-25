import React, { useState } from 'react';
import { PRACTICE_AREAS } from '../constants';
import { ArrowRight, X } from 'lucide-react';
import { PracticeArea } from '../types';
import { useAppointment } from '../contexts/AppointmentContext';

const PracticeAreas: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);
  const { openAppointment } = useAppointment();

  return (
    <section id="atuacao" className="py-20 bg-slate-100 scroll-mt-28">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-600 font-bold tracking-wider uppercase text-sm">Especialidades</span>
          <h2 className="text-3xl md:text-4xl font-serif text-navy-900 mt-2">Áreas de Atuação</h2>
          <p className="text-slate-600 mt-4">Oferecemos suporte jurídico completo nas principais esferas do direito, garantindo uma defesa técnica e estratégica.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRACTICE_AREAS.map((area) => (
            <div 
              key={area.id}
              className="bg-white p-8 rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border-b-4 border-transparent hover:border-gold-500"
              onClick={() => setSelectedArea(area)}
            >
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-navy-900 transition-colors">
                <area.icon className="text-navy-900 group-hover:text-gold-500 transition-colors" size={32} />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">{area.title}</h3>
              <p className="text-slate-600 text-sm mb-4">{area.description}</p>
              <button className="text-gold-600 font-bold text-sm flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                Saiba mais <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Details */}
      {selectedArea && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-navy-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full relative p-8 animate-slide-up">
            <button 
              onClick={() => setSelectedArea(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-navy-900 p-3 rounded-full text-gold-500">
                <selectedArea.icon size={28} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-navy-900">{selectedArea.title}</h3>
            </div>
            
            <p className="text-slate-600 leading-relaxed mb-8">
              {selectedArea.fullText}
            </p>

            <button 
              onClick={() => { setSelectedArea(null); openAppointment(); }}
              className="block w-full text-center bg-gold-600 text-white py-3 rounded-sm font-bold hover:bg-gold-500 transition-colors"
            >
              Agendar consulta sobre este tema
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default PracticeAreas;