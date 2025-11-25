import React from 'react';
import { BRUNA_IMAGE_URL } from '../constants';
import { Award, BookOpen, Scale } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-white scroll-mt-32">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Image Side - Styled for Dark Background Photo */}
          <div className="lg:w-1/2 relative group">
            {/* Decorative Gold Frame offset */}
            <div className="absolute top-4 -left-4 w-full h-full border-2 border-gold-500 z-0 hidden md:block"></div>
            
            {/* Image Container with shadow */}
            <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl bg-navy-900">
              <img 
                src={BRUNA_IMAGE_URL} 
                alt="Dra. Bruna Gabriele - Advogada especialista" 
                className="w-full h-[600px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay gradient to help blend if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Quote Card */}
            <div className="absolute bottom-10 -right-4 z-20 bg-white p-6 shadow-xl max-w-xs hidden md:block border-l-4 border-gold-500">
              <p className="text-navy-900 font-serif text-xl italic leading-tight">"A justiça é o alicerce de uma sociedade livre e próspera."</p>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:w-1/2">
            <span className="text-gold-600 font-bold tracking-wider uppercase text-sm">Sobre a Advogada</span>
            <h2 className="text-4xl font-serif text-navy-900 mt-2 mb-6">Dra. Bruna Gabriele</h2>
            
            <p className="text-slate-600 mb-6 leading-relaxed text-lg">
              Com sólida formação acadêmica, a Dra. Bruna Gabriele construiu sua trajetória pautada na ética, responsabilidade e excelência técnica. Graduada em Direito pelo Centro Universitário FMU, atua nas áreas Cível e Criminal com foco em estratégias personalizadas.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-navy-900 p-3 rounded-full text-gold-500 shadow-lg">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 text-lg">Especialista Certificada</h4>
                  <p className="text-slate-600">Pós-graduação em Direito Contratual pela Fundação Getulio Vargas (FGV).</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-navy-900 p-3 rounded-full text-gold-500 shadow-lg">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 text-lg">Atualização Constante</h4>
                  <p className="text-slate-600">Certificação em Inglês pela WiseUp Language School e desenvolvimento contínuo de competências em tribunais e consultoria jurídica, participação ativa em congressos internacionais e autora de artigos jurídicos.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-navy-900 p-3 rounded-full text-gold-500 shadow-lg">
                  <Scale size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 text-lg">Missão & Valores</h4>
                  <p className="text-slate-600">Atuar com transparência, humanidade e rigor técnico, sempre priorizando o interesse e a segurança jurídica do cliente.</p>
                </div>
              </div>
            </div>

          
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;