import React from 'react';
import { Clock, Shield, Users, Monitor, FileText, Target } from 'lucide-react';

const Differentiators: React.FC = () => {
  const items = [
    { icon: Users, title: "Atendimento Humanizado", text: "Você não é apenas um número de processo. Tratamos cada história com respeito." },
    { icon: Shield, title: "Transparência Total", text: "Sem 'juridiquês'. Explicamos tudo de forma clara e objetiva." },
    { icon: Clock, title: "Prazos Respeitados", text: "Agilidade na condução do processo e pontualidade nos retornos." },
    { icon: Target, title: "Estratégia Personalizada", text: "Não usamos modelos prontos. Cada caso tem uma tese única." },
    { icon: Monitor, title: "Híbrido (Online/Presencial)", text: "Tecnologia para facilitar seu acesso à justiça, onde você estiver." },
    { icon: FileText, title: "Relatórios Constantes", text: "Você será informado de cada movimentação importante do seu caso." },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif text-navy-900">Por que escolher nosso escritório?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 hover:border-gold-200 transition-colors">
              <div className="bg-navy-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-navy-900">
                <item.icon size={24} />
              </div>
              <h3 className="font-bold text-lg text-navy-900 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentiators;
