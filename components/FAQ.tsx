import React, { useState } from 'react';
import { FAQS } from '../constants';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-slate-50 scroll-mt-32">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="bg-gold-100 text-gold-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <HelpCircle size={14} />
              Dúvidas
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-navy-900">Perguntas Frequentes</h2>
          <p className="text-slate-600 mt-4 text-lg">
            Esclareça suas principais dúvidas sobre nossos serviços e atendimento jurídico.
          </p>
        </div>

        {/* Layout changed to grid for horizontal display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-lg transition-all duration-300 border h-fit ${openIndex === index ? 'shadow-md border-gold-200' : 'shadow-sm border-slate-100 hover:shadow-md'}`}
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className={`font-bold text-lg transition-colors pr-4 ${openIndex === index ? 'text-gold-600' : 'text-navy-900 group-hover:text-navy-800'}`}>
                  {faq.question}
                </span>
                <div className={`transition-transform duration-300 shrink-0 ${openIndex === index ? 'rotate-180' : 'rotate-0'}`}>
                  {openIndex === index ? (
                    <Minus size={20} className="text-gold-500" />
                  ) : (
                    <Plus size={20} className="text-slate-400 group-hover:text-gold-500 transition-colors" />
                  )}
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-6 pt-2">
                  <div className="border-t border-slate-100 pt-4 text-slate-600 leading-relaxed text-base">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;