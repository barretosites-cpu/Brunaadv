import React, { useState } from 'react';
import { CheckCircle2, X, FileText, Loader2 } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { sendEmail } from '../services/emailService';

const Services: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', area: 'Consultoria Empresarial', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { addRequest } = useAdmin();

  const serviceList = [
    {
      title: "Consultoria Jurídica",
      desc: "Análise preventiva de riscos e direcionamento estratégico para tomada de decisões."
    },
    {
      title: "Análise de Contratos",
      desc: "Revisão minuciosa de cláusulas para garantir segurança jurídica em negócios."
    },
    {
      title: "Contencioso Judicial",
      desc: "Representação vigorosa em processos judiciais em todas as instâncias."
    },
    {
      title: "Compliance",
      desc: "Adequação de empresas às normas legais e regulatórias vigentes."
    },
    {
      title: "Gestão de Riscos",
      desc: "Identificação e mitigação de passivos trabalhistas e tributários."
    },
    {
      title: "Assessoria Full-Service",
      desc: "Acompanhamento mensal para empresas e famílias com demandas recorrentes."
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. Add to Admin Panel
    addRequest({
      category: 'Proposta',
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      type: formData.area,
      description: formData.message
    });

    // 2. Send Email
    await sendEmail("Solicitação de Proposta", {
      Nome: formData.name,
      Email: formData.email,
      Telefone: formData.phone,
      Area: formData.area,
      Detalhes: formData.message
    });

    setLoading(false);
    setSubmitted(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', area: 'Consultoria Empresarial', message: '' });
    }, 300);
  };

  return (
    <section id="servicos" className="py-20 bg-navy-900 text-white scroll-mt-28">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12">
          
          <div className="md:w-1/3">
            <span className="text-gold-500 font-bold tracking-wider uppercase text-sm">O que fazemos</span>
            <h2 className="text-4xl font-serif mt-2 mb-6">Serviços Personalizados</h2>
            <p className="text-slate-300 mb-8">
              Não entregamos apenas peças jurídicas, entregamos soluções. Nossa abordagem é desenhada para resolver o seu problema com o menor impacto possível.
            </p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="inline-block border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white px-6 py-3 rounded-sm transition-colors font-bold"
            >
              Solicitar Proposta
            </button>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceList.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <CheckCircle2 className="text-gold-500 shrink-0" size={24} />
                <div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* PROPOSAL MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-lg rounded-lg shadow-2xl relative overflow-hidden animate-slide-up text-slate-800">
            {/* Header */}
            <div className="bg-navy-900 p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                 <FileText className="text-gold-500" />
                 <h3 className="font-serif font-bold text-xl">Solicitação de Proposta</h3>
              </div>
              <button onClick={handleClose} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-navy-900 mb-1">Nome Completo</label>
                    <input 
                      required
                      type="text" 
                      className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-navy-900 mb-1">E-mail</label>
                      <input 
                        required
                        type="email" 
                        className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-navy-900 mb-1">Telefone</label>
                      <input 
                        required
                        type="tel" 
                        className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-navy-900 mb-1">Área de Interesse</label>
                    <select 
                      className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors bg-white"
                      value={formData.area}
                      onChange={e => setFormData({...formData, area: e.target.value})}
                    >
                      <option>Consultoria Empresarial</option>
                      <option>Análise de Contratos</option>
                      <option>Planejamento Sucessório</option>
                      <option>Contencioso Cível/Trabalhista</option>
                      <option>Outros Serviços</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-navy-900 mb-1">Mensagem (Detalhes da demanda)</label>
                    <textarea 
                      required
                      rows={3}
                      className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors resize-none"
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      placeholder="Descreva brevemente o que sua empresa ou você precisa..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-3 rounded-sm transition-colors mt-2 flex items-center justify-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : "Enviar Solicitação"}
                  </button>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="text-green-600" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">Proposta Solicitada!</h3>
                  <p className="text-slate-600 mb-6">
                    Recebemos seus dados. Nossa equipe comercial entrará em contato para entender melhor sua necessidade.
                  </p>
                  <button 
                    onClick={handleClose}
                    className="bg-navy-900 text-white font-bold py-2 px-6 rounded-sm hover:bg-navy-800 transition-colors"
                  >
                    Fechar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;