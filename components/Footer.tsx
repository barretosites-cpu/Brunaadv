import React from 'react';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 text-white border-t border-navy-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="col-span-1 md:col-span-1">
             <div className="flex flex-col mb-4">
              <span className="text-2xl font-bold text-slate-100 font-serif">BRUNA</span>
              <span className="text-xs tracking-[0.2em] text-gold-500 uppercase">Advocacia & Consultoria</span>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Defendendo seus direitos com excelência, ética e dedicação desde 2023.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/advbrunagabriele/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="https://www.linkedin.com/in/bruna-g-b2a085129/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 font-serif">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#hero" className="hover:text-gold-500">Home</a></li>
              <li><a href="#sobre" className="hover:text-gold-500">Sobre</a></li>
              <li><a href="#atuacao" className="hover:text-gold-500">Áreas de Atuação</a></li>
              <li><a href="#blog" className="hover:text-gold-500">Blog Jurídico</a></li>
              <li><a href="#contato" className="hover:text-gold-500">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 font-serif">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-gold-500">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-gold-500">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-gold-500">LGPD</a></li>
              <li>CNPJ: 00.000.000/0001-00</li>
              <li>OAB/SP 000.000</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 font-serif">Localização</h4>
            <div className="h-32 w-full bg-slate-800 rounded-sm overflow-hidden">
               {/* Static Map Placeholder */}
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.141948218903!2d-46.654929985022135!3d-23.56333998468195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1629815000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={false} 
                loading="lazy">
               </iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-800 pt-8 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Bruna Advocacia & Consultoria. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;