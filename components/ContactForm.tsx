import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, X, Siren, CheckCircle2, Loader2 } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { sendEmail } from '../services/emailService';

const ContactForm: React.FC = () => {
  // Standard Form State
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', type: 'Cível', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Urgency Modal State
  const [isUrgencyOpen, setIsUrgencyOpen] = useState(false);
  const [urgencyForm, setUrgencyForm] = useState({ name: '', phone: '', type: 'Criminal (Flagrante)' });
  const [urgencySubmitted, setUrgencySubmitted] = useState(false);
  const [urgencyLoading, setUrgencyLoading] = useState(false);

  // Admin Context
  const { addRequest } = useAdmin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // 1. Add to Admin Panel
    addRequest({
      category: 'Contato',
      name: formState.name,
      email: formState.email,
      phone: formState.phone,
      type: formState.type, // Area of interest
      description: formState.message
    });

    // 2. Send Email
    await sendEmail("Nova Mensagem de Contato", {
      Nome: formState.name,
      Email: formState.email,
      Telefone: formState.phone,
      Interesse: formState.type,
      Mensagem: formState.message
    });

    setLoading(false);
    setSubmitted(true);
  };

  const handleUrgencySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUrgencyLoading(true);
    
    // 1. Add to Admin Panel
    addRequest({
      category: 'Urgência',
      name: urgencyForm.name,
      phone: urgencyForm.phone,
      type: urgencyForm.type
    });

    // 2. Send Email
    await sendEmail("URGÊNCIA - Plantão 24h", {
      Nome: urgencyForm.name,
      Telefone: urgencyForm.phone,
      Motivo: urgencyForm.type,
      Prioridade: "ALTA"
    });

    setUrgencyLoading(false);
    setUrgencySubmitted(true);
  };

  return (
    <section id="contato" className="py-20 bg-navy-900 relative scroll-mt-32">
      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Info Side */}
          <div className="lg:w-2/5 p-12 bg-navy-800 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-serif mb-6">Entre em Contato</h2>
              <p className="text-slate-300 mb-8">Estamos prontos para analisar seu caso com a atenção que ele merece.</p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="text-gold-500 shrink-0" />
                  <div>
                    <h4 className="font-bold">Telefone / WhatsApp</h4>
                    <p className="text-slate-300">(11) 99360-6594</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-gold-500 shrink-0" />
                  <div>
                    <h4 className="font-bold">E-mail</h4>
                    <p className="text-slate-300 break-words">barretosites@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold-500 shrink-0" />
                  <div>
                    <h4 className="font-bold">Endereço</h4>
                    <p className="text-slate-300">Av. Paulista, 1000, Sala 501<br/>Bela Vista, São Paulo - SP</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-gold-500 shrink-0" />
                  <div>
                    <h4 className="font-bold">Horário</h4>
                    <p className="text-slate-300">Seg - Sex: 09h às 18h</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-navy-700">
               <button 
                 onClick={() => setIsUrgencyOpen(true)}
                 className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-sm transition-colors animate-pulse flex items-center justify-center gap-2"
               >
                 <Siren size={20} />
                 Atendimento 24h - Urgências
               </button>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-12">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-navy-900 mb-2">Nome Completo</label>
                    <input 
                      required
                      type="text" 
                      className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                      value={formState.name}
                      onChange={e => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-navy-900 mb-2">Telefone</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                      value={formState.phone}
                      onChange={e => setFormState({...formState, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <label className="block text-sm font-bold text-navy-900 mb-2">E-mail</label>
                    <input 
                      required
                      type="email" 
                      className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                      value={formState.email}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-navy-900 mb-2">Área de Interesse</label>
                    <select 
                      className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors bg-white"
                      value={formState.type}
                      onChange={e => setFormState({...formState, type: e.target.value})}
                    >
                      <option>Cível</option>
                      <option>Família</option>
                      <option>Trabalhista</option>
                      <option>Empresarial</option>
                      <option>Outros</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-navy-900 mb-2">Mensagem (Resumo do caso)</label>
                  <textarea 
                    rows={4}
                    required
                    className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors resize-none"
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-4 rounded-sm transition-colors text-lg flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" /> : "Enviar Mensagem"}
                </button>
                <p className="text-xs text-slate-400 text-center mt-4">
                  Seus dados estão protegidos conforme a LGPD.
                </p>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="text-green-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-navy-900 mb-2">Mensagem Enviada!</h3>
                <p className="text-slate-600">Recebemos sua solicitação. Entraremos em contato em breve.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-gold-600 hover:underline"
                >
                  Enviar nova mensagem
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* URGENCY MODAL (RED PANEL) */}
      {isUrgencyOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-navy-900/90 backdrop-blur-sm animate-fade-in">
          <div className="bg-red-700 w-full max-w-lg rounded-lg shadow-2xl relative overflow-hidden animate-slide-up border-2 border-red-500">
            {/* Close Button */}
            <button 
              onClick={() => setIsUrgencyOpen(false)}
              className="absolute top-4 right-4 text-red-200 hover:text-white transition-colors z-20"
            >
              <X size={28} />
            </button>

            {/* Header */}
            <div className="bg-red-800 p-8 text-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-white to-red-500 animate-pulse"></div>
               <div className="inline-block p-3 bg-red-900/50 rounded-full mb-4 border border-red-500">
                 <Siren size={32} className="text-white animate-pulse" />
               </div>
               <h2 className="text-3xl font-bold text-white uppercase tracking-wider">Plantão Urgente</h2>
               <p className="text-red-100 mt-2 text-sm">Preencha para contato imediato do advogado de plantão.</p>
            </div>

            {/* Body */}
            <div className="p-8">
              {!urgencySubmitted ? (
                <form onSubmit={handleUrgencySubmit} className="space-y-6">
                   <div>
                    <label className="block text-sm font-bold text-red-100 mb-1">Nome Completo</label>
                    <input 
                      required
                      type="text" 
                      className="w-full p-4 bg-red-800 border border-red-600 text-white placeholder-red-300 rounded-sm focus:border-white focus:ring-1 focus:ring-white outline-none transition-colors"
                      placeholder="Digite seu nome"
                      value={urgencyForm.name}
                      onChange={e => setUrgencyForm({...urgencyForm, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-red-100 mb-1">Telefone (WhatsApp)</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full p-4 bg-red-800 border border-red-600 text-white placeholder-red-300 rounded-sm focus:border-white focus:ring-1 focus:ring-white outline-none transition-colors"
                      placeholder="(DD) 99999-9999"
                      value={urgencyForm.phone}
                      onChange={e => setUrgencyForm({...urgencyForm, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-red-100 mb-1">Motivo da Urgência</label>
                    <select 
                      className="w-full p-4 bg-red-800 border border-red-600 text-white rounded-sm focus:border-white focus:ring-1 focus:ring-white outline-none transition-colors cursor-pointer"
                      value={urgencyForm.type}
                      onChange={e => setUrgencyForm({...urgencyForm, type: e.target.value})}
                    >
                      <option className="bg-red-800">Criminal (Prisão/Flagrante)</option>
                      <option className="bg-red-800">Violência Doméstica</option>
                      <option className="bg-red-800">Busca e Apreensão</option>
                      <option className="bg-red-800">Saúde/Liminar Médica</option>
                      <option className="bg-red-800">Outro Caso Urgente</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    disabled={urgencyLoading}
                    className="w-full bg-white text-red-700 hover:bg-red-50 font-black py-4 rounded-sm transition-all text-lg shadow-lg uppercase tracking-wide flex items-center justify-center gap-2"
                  >
                    {urgencyLoading ? <Loader2 className="animate-spin text-red-600" /> : <>Solicitar Plantão Agora <Siren size={20} /></>}
                  </button>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <CheckCircle2 className="text-red-600" size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Solicitação Recebida!</h3>
                  <p className="text-red-100 mb-6">
                    O advogado de plantão recebeu seu alerta e entrará em contato pelo telefone informado nos próximos minutos.
                  </p>
                  <button 
                    onClick={() => { setIsUrgencyOpen(false); setUrgencySubmitted(false); setUrgencyForm({ name: '', phone: '', type: 'Criminal (Flagrante)' }); }}
                    className="text-white font-bold hover:underline"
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

export default ContactForm;