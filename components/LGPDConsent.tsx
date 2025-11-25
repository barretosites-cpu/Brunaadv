import React, { useState, useEffect } from 'react';

const LGPDConsent: React.FC = () => {
  const [accepted, setAccepted] = useState(true); // Default to true to avoid flashing on first render check
  const [show, setShow] = useState(false);

  useEffect(() => {
    const isAccepted = localStorage.getItem('lgpd_consent');
    if (!isAccepted) {
      setAccepted(false);
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('lgpd_consent', 'true');
    setAccepted(true);
    setShow(false);
  };

  if (accepted && !show) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-navy-900/95 text-white p-4 md:p-6 z-[60] backdrop-blur-md border-t border-gold-500">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-300 text-center md:text-left">
          Nós utilizamos cookies e tecnologias semelhantes para melhorar a sua experiência, de acordo com a nossa <a href="#" className="underline text-gold-500 hover:text-white">Política de Privacidade</a>. Ao continuar navegando, você concorda com estas condições.
        </p>
        <button 
          onClick={handleAccept}
          className="bg-gold-600 hover:bg-gold-500 text-white px-6 py-2 rounded-sm font-bold text-sm transition-colors whitespace-nowrap"
        >
          Aceitar e Fechar
        </button>
      </div>
    </div>
  );
};

export default LGPDConsent;
