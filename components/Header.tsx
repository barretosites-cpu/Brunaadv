import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Lock } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openAdmin } = useAdmin();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Áreas de Atuação', href: '#atuacao' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Blog', href: '#blog' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contato', href: '#contato' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // For Home/Hero, we force scroll to top to ensure exact alignment
    if (href === '#hero') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setIsOpen(false); // Close mobile menu if open
      
      // Optional: Clear hash without jump
      if (window.history.pushState) {
        window.history.pushState(null, '', window.location.pathname);
      }
    } else {
      setIsOpen(false);
    }
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-navy-900 shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo - Links to Hero (Defendendo seus direitos...) */}
        <div className="text-white font-serif tracking-wide hover:opacity-90 transition-opacity">
          <a 
            href="#hero" 
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex flex-col"
          >
            <span className="text-2xl font-bold text-slate-100">BRUNA</span>
            <span className="text-xs tracking-[0.2em] text-gold-500 uppercase">Advocacia & Consultoria</span>
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-slate-300 hover:text-gold-500 text-sm font-medium transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/5511993606594" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-gold-600 hover:bg-gold-500 text-white px-5 py-2 rounded-sm text-sm font-bold transition-all flex items-center gap-2"
          >
            <MessageCircle size={16} />
            Fale com a Advogada
          </a>
          
          {/* Admin Button */}
          <button 
            onClick={openAdmin}
            className="text-slate-500 hover:text-white transition-colors"
            title="Acesso Administrativo"
          >
            <Lock size={16} />
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-navy-900 border-t border-navy-800 shadow-xl flex flex-col p-6 space-y-4 animate-fade-in">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-slate-200 hover:text-gold-500 text-lg font-medium border-b border-navy-800 pb-2"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/5511993606594"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-600 text-center text-white py-3 rounded-sm font-bold"
          >
            Fale com a Advogada
          </a>
          <button 
            onClick={() => { setIsOpen(false); openAdmin(); }}
            className="text-slate-500 text-center text-sm flex items-center justify-center gap-2"
          >
            <Lock size={14} /> Administrador
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;