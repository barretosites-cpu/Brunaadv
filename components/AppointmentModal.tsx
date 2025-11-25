import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, Calendar as CalendarIcon, Clock, Check, ChevronRight, User, Loader2 } from 'lucide-react';
import { useAppointment } from '../contexts/AppointmentContext';
import { useAdmin } from '../contexts/AdminContext';
import { useLawyer } from '../contexts/LawyerContext';
import { sendEmail } from '../services/emailService';

const AppointmentModal: React.FC = () => {
  const { isAppointmentOpen, closeAppointment } = useAppointment();
  const { addRequest } = useAdmin();
  const { lawyers } = useLawyer();
  
  const [step, setStep] = useState(1);
  const [selectedLawyer, setSelectedLawyer] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: ''
  });

  // Calendar Logic (Simplified for Demo)
  const currentMonth = "Outubro 2025";
  const daysInMonth = 31;
  const startDayOffset = 2; // Starts on Wednesday for example
  
  const timeSlots = [
    "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"
  ];

  // Reset state when closing
  useEffect(() => {
    if (!isAppointmentOpen) {
      setTimeout(() => {
        setStep(1);
        setSelectedLawyer(null);
        setSelectedDate(null);
        setSelectedTime(null);
        setFormData({ name: '', email: '', phone: '', description: '' });
      }, 300);
    }
  }, [isAppointmentOpen]);

  const handleNext = () => {
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    const dateStr = `${selectedDate}/10/2025`;
    
    // 1. Add to Admin Panel
    addRequest({
      category: 'Agendamento',
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      description: formData.description,
      lawyer: selectedLawyer || 'Advogado',
      date: dateStr,
      time: selectedTime || ''
    });

    // 2. Send Email
    await sendEmail("Novo Agendamento de Consulta", {
      Cliente: formData.name,
      Email: formData.email,
      Telefone: formData.phone,
      Advogado: selectedLawyer || 'Advogado',
      Data: `${dateStr} às ${selectedTime}`,
      Resumo: formData.description
    });

    setLoading(false);
    handleNext();
  };

  if (!isAppointmentOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-navy-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh] animate-slide-up">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2">
            {step > 1 && step < 4 && (
              <button onClick={handleBack} className="text-slate-400 hover:text-navy-900 transition-colors">
                <ChevronLeft size={24} />
              </button>
            )}
            <h3 className="font-serif font-bold text-navy-900 text-lg">
              {step === 1 && "Selecione o Profissional"}
              {step === 2 && "Escolha Data e Horário"}
              {step === 3 && "Seus Dados"}
              {step === 4 && "Agendamento Confirmado"}
            </h3>
          </div>
          <button onClick={closeAppointment} className="text-slate-400 hover:text-red-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-1">
          <div 
            className="bg-gold-500 h-1 transition-all duration-500 ease-out" 
            style={{ width: `${(step / 4) * 100}%` }}
          ></div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {/* STEP 1: Lawyer Selection */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <p className="text-slate-600 text-sm text-center mb-6">Escolha o especialista ideal para o seu caso.</p>
              
              {lawyers.map((lawyer) => (
                <div 
                  key={lawyer.id}
                  onClick={() => { setSelectedLawyer(lawyer.name); handleNext(); }}
                  className="group flex items-center gap-4 p-4 border border-slate-200 rounded-lg cursor-pointer hover:border-gold-500 hover:bg-gold-50/30 transition-all duration-300 shadow-sm"
                >
                  <img 
                    src={lawyer.imageUrl} 
                    alt={lawyer.name} 
                    className="w-24 h-32 rounded-lg object-cover border border-slate-100 shadow-md group-hover:border-gold-500 transition-colors object-top" 
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-navy-900 text-lg group-hover:text-gold-600 transition-colors">{lawyer.name}</h4>
                    <p className="text-sm text-slate-500">{lawyer.specialty}</p>
                    {lawyer.isCertified && (
                      <p className="text-xs text-gold-600 mt-1 font-bold">Especialista Certificada</p>
                    )}
                  </div>
                  <ChevronRight className="text-slate-300 group-hover:text-gold-500 transition-colors" />
                </div>
              ))}
            </div>
          )}

          {/* STEP 2: Calendar & Time */}
          {step === 2 && (
            <div className="animate-fade-in space-y-6">
              {/* Month Header */}
              <div className="flex items-center justify-between mb-4">
                <button className="p-1 hover:bg-slate-100 rounded-full"><ChevronLeft size={20} className="text-slate-400" /></button>
                <span className="font-serif font-bold text-navy-900">{currentMonth}</span>
                <button className="p-1 hover:bg-slate-100 rounded-full"><ChevronRight size={20} className="text-slate-400" /></button>
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-2 mb-8 text-center">
                {['D','S','T','Q','Q','S','S'].map((d, i) => (
                  <span key={i} className="text-xs font-bold text-slate-400 mb-2">{d}</span>
                ))}
                {Array.from({ length: startDayOffset }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const isSelected = selectedDate === day;
                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDate(day)}
                      className={`
                        h-9 w-9 rounded-full text-sm flex items-center justify-center transition-all
                        ${isSelected ? 'bg-gold-500 text-white shadow-md transform scale-110' : 'text-slate-700 hover:bg-slate-100'}
                      `}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Time Slots */}
              <div className="border-t border-slate-100 pt-6">
                <h4 className="text-sm font-bold text-navy-900 mb-4 flex items-center gap-2">
                  <Clock size={16} className="text-gold-500" />
                  Horários Disponíveis {selectedDate && `- Dia ${selectedDate}`}
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      disabled={!selectedDate}
                      onClick={() => setSelectedTime(time)}
                      className={`
                        py-2 px-3 rounded-sm text-sm border transition-all
                        ${selectedTime === time 
                          ? 'bg-navy-900 border-navy-900 text-white' 
                          : 'border-slate-200 text-slate-600 hover:border-gold-500 hover:text-gold-600'}
                        ${!selectedDate && 'opacity-50 cursor-not-allowed'}
                      `}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 sticky bottom-0 bg-white">
                <button
                  onClick={handleNext}
                  disabled={!selectedDate || !selectedTime}
                  className="w-full bg-gold-600 hover:bg-gold-500 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-sm transition-colors"
                >
                  Confirmar Horário
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Form */}
          {step === 3 && (
            <div className="animate-fade-in space-y-4">
              <div>
                <label className="block text-sm font-bold text-navy-900 mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-navy-900 mb-1">E-mail</label>
                <input 
                  type="email" 
                  className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-navy-900 mb-1">WhatsApp / Telefone</label>
                <input 
                  type="tel" 
                  className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-navy-900 mb-1">Resumo do Caso</label>
                <textarea 
                  rows={3}
                  className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleSubmit}
                  disabled={!formData.name || !formData.phone || loading}
                  className="w-full bg-navy-900 hover:bg-navy-800 disabled:bg-slate-300 text-white font-bold py-3 rounded-sm transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" /> : "Agendar Consulta"}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success */}
          {step === 4 && (
            <div className="animate-fade-in flex flex-col items-center justify-center text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce-short">
                <Check className="text-green-600" size={40} />
              </div>
              <h2 className="text-2xl font-serif font-bold text-navy-900 mb-2">Agendamento Realizado!</h2>
              <p className="text-slate-500 mb-8 max-w-xs mx-auto">
                Sua solicitação foi enviada com sucesso. Em breve você receberá a confirmação no WhatsApp.
              </p>

              <div className="bg-slate-50 border border-slate-100 rounded-lg p-6 w-full text-left mb-8 shadow-sm">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="block text-slate-400 text-xs uppercase font-bold tracking-wider mb-1">Profissional</span>
                    <span className="text-navy-900 font-bold">{selectedLawyer}</span>
                  </div>
                  <div>
                    <span className="block text-slate-400 text-xs uppercase font-bold tracking-wider mb-1">Data</span>
                    <span className="text-navy-900 font-bold">{selectedDate}/10/2025</span>
                  </div>
                  <div>
                    <span className="block text-slate-400 text-xs uppercase font-bold tracking-wider mb-1">Horário</span>
                    <span className="text-navy-900 font-bold">{selectedTime}</span>
                  </div>
                  <div>
                    <span className="block text-slate-400 text-xs uppercase font-bold tracking-wider mb-1">Cliente</span>
                    <span className="text-navy-900 font-bold truncate">{formData.name}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col w-full gap-3">
                <button 
                  onClick={closeAppointment}
                  className="w-full bg-white border border-gold-500 text-gold-600 font-bold py-3 rounded-sm hover:bg-gold-50 transition-colors"
                >
                  Voltar ao Início
                </button>
                <button className="text-slate-400 text-sm hover:text-navy-900 underline">
                  Adicionar ao Google Agenda
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal;