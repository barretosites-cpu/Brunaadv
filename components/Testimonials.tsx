import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gold-600 font-bold tracking-wider uppercase text-sm">Depoimentos</span>
          <h2 className="text-3xl font-serif text-navy-900 mt-2">O que dizem nossos clientes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-slate-50 p-8 rounded-lg relative overflow-hidden group hover:shadow-lg transition-all duration-300">
              {/* Decorative Quote Icon - Watermark style */}
              <Quote 
                className="absolute top-2 left-2 text-gold-200 opacity-30 transform -scale-x-100" 
                size={64} 
                fill="currentColor"
                strokeWidth={0}
              />
              
              <div className="relative z-10">
                <p className="text-slate-600 italic mb-6 leading-relaxed pt-2">
                  {t.text}
                </p>
                <div className="border-t border-gold-200/50 pt-4">
                  <h4 className="font-bold text-navy-900">{t.name}</h4>
                  <span className="text-sm text-gold-600">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;