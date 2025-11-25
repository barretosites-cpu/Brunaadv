import React, { useState, useRef } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import { useLawyer } from '../contexts/LawyerContext';
import { X, Siren, User, Phone, Clock, FileWarning, Calendar, Filter, Lock, LogIn, AlertCircle, MessageSquare, Trash2, Download, Upload, Database, FileText, Users, Plus, Link } from 'lucide-react';

const AdminPanel: React.FC = () => {
  const { isAdminOpen, closeAdmin, requests, isAuthenticated, login, deleteRequest, importRequests } = useAdmin();
  const { lawyers, addLawyer, deleteLawyer } = useLawyer();
  
  const [filter, setFilter] = useState<'Todos' | 'Urgência' | 'Agendamento' | 'Contato' | 'Proposta' | 'Equipe'>('Todos');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Add Lawyer State
  const [newLawyer, setNewLawyer] = useState({ name: '', specialty: '', imageUrl: '' });

  if (!isAdminOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      setLoginError(false);
      setEmail('');
      setPassword('');
    } else {
      setLoginError(true);
    }
  };

  const handleAddLawyer = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLawyer.name && newLawyer.specialty && newLawyer.imageUrl) {
      addLawyer(newLawyer);
      setNewLawyer({ name: '', specialty: '', imageUrl: '' });
      alert('Advogado adicionado com sucesso!');
    }
  };

  // Export Data to JSON
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(requests));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "backup_advocacia.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  // Import Data from JSON
  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileObj = event.target.files && event.target.files[0];
    if (!fileObj) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        if (Array.isArray(json)) {
          importRequests(json);
          alert('Dados importados com sucesso!');
        } else {
          alert('Arquivo de backup inválido.');
        }
      } catch (error) {
        console.error(error);
        alert('Erro ao ler arquivo de backup.');
      }
    };
    reader.readAsText(fileObj);
    event.target.value = ''; // Reset input
  };

  // --------------------------------------------------------------------------
  // LOGIN SCREEN
  // --------------------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy-900/90 backdrop-blur-md animate-fade-in">
        <div className="bg-white w-full max-w-md rounded-lg shadow-2xl p-8 relative animate-slide-up border-t-4 border-gold-500">
          <button 
            onClick={closeAdmin}
            className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"
          >
            <X size={24} />
          </button>
          
          <div className="text-center mb-8">
            <div className="bg-navy-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gold-500">
              <Lock size={32} />
            </div>
            <h2 className="text-2xl font-serif font-bold text-navy-900">Acesso Restrito</h2>
            <p className="text-slate-500 text-sm mt-1">Área exclusiva para administração.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-navy-900 mb-1">E-mail</label>
              <input 
                type="email" 
                className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-navy-900 mb-1">Senha</label>
              <input 
                type="password" 
                className="w-full p-3 border border-slate-300 rounded-sm focus:border-gold-500 outline-none transition-colors"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {loginError && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-sm flex items-center gap-2 border border-red-200">
                <AlertCircle size={16} /> Credenciais inválidas. Tente novamente.
              </div>
            )}

            <button 
              type="submit" 
              className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-3 rounded-sm transition-colors flex items-center justify-center gap-2 mt-4"
            >
              <LogIn size={18} /> Entrar no Painel
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // DASHBOARD SCREEN (AUTHENTICATED)
  // --------------------------------------------------------------------------
  
  const filteredRequests = requests.filter(req => filter === 'Todos' || req.category === filter);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-4xl h-[85vh] rounded-lg shadow-2xl flex flex-col overflow-hidden animate-slide-up border border-slate-200">
        
        {/* Header */}
        <div className="bg-navy-900 text-white p-6 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-slate-700 p-2 rounded-md">
              <User size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif">Painel Administrativo</h2>
              <div className="flex items-center gap-2">
                <p className="text-slate-400 text-xs uppercase tracking-wider">Gestão de Solicitações</p>
                <span className="bg-slate-700 text-gold-500 text-[10px] px-1.5 rounded flex items-center gap-1" title="Dados salvos no navegador local">
                   <Database size={10} /> Local
                </span>
              </div>
            </div>
          </div>
          <button onClick={closeAdmin} className="text-slate-400 hover:text-white transition-colors">
            <X size={28} />
          </button>
        </div>

        {/* Filters */}
        <div className="bg-slate-100 p-4 flex items-center gap-4 border-b border-slate-200 overflow-x-auto shrink-0">
          <div className="flex items-center gap-2 text-slate-500 font-bold text-sm uppercase tracking-wide">
             <Filter size={16} /> Filtros:
          </div>
          <button 
            onClick={() => setFilter('Todos')}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${filter === 'Todos' ? 'bg-navy-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
          >
            Todos
          </button>
          <button 
            onClick={() => setFilter('Urgência')}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${filter === 'Urgência' ? 'bg-red-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
          >
            <Siren size={14} /> Urgências
          </button>
          <button 
            onClick={() => setFilter('Agendamento')}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${filter === 'Agendamento' ? 'bg-gold-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
          >
            <Calendar size={14} /> Agendamentos
          </button>
          <button 
            onClick={() => setFilter('Proposta')}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${filter === 'Proposta' ? 'bg-purple-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
          >
            <FileText size={14} /> Propostas
          </button>
          <button 
            onClick={() => setFilter('Contato')}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${filter === 'Contato' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
          >
            <MessageSquare size={14} /> Mensagens
          </button>
          <div className="w-px h-6 bg-slate-300 mx-2"></div>
          <button 
            onClick={() => setFilter('Equipe')}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${filter === 'Equipe' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
          >
            <Users size={14} /> Equipe
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
          
          {/* TEAM MANAGEMENT VIEW */}
          {filter === 'Equipe' ? (
            <div className="animate-fade-in">
              <div className="bg-white p-6 rounded-md shadow-sm border border-slate-200 mb-8">
                <h3 className="font-bold text-lg text-navy-900 mb-4 flex items-center gap-2">
                  <Plus size={20} className="text-gold-600" /> Adicionar Novo Advogado
                </h3>
                <form onSubmit={handleAddLawyer} className="flex flex-col md:flex-row gap-4 items-end">
                  <div className="flex-1 w-full">
                    <label className="block text-xs font-bold text-slate-500 mb-1">Nome Completo</label>
                    <input 
                      type="text" 
                      className="w-full p-2 border border-slate-300 rounded-sm text-sm"
                      placeholder="Ex: Dr. João Silva"
                      value={newLawyer.name}
                      onChange={e => setNewLawyer({...newLawyer, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="flex-1 w-full">
                    <label className="block text-xs font-bold text-slate-500 mb-1">Especialidade</label>
                    <input 
                      type="text" 
                      className="w-full p-2 border border-slate-300 rounded-sm text-sm"
                      placeholder="Ex: Criminal e Previdenciário"
                      value={newLawyer.specialty}
                      onChange={e => setNewLawyer({...newLawyer, specialty: e.target.value})}
                      required
                    />
                  </div>
                  <div className="flex-1 w-full">
                    <label className="block text-xs font-bold text-slate-500 mb-1">URL da Foto</label>
                    <div className="relative">
                      <Link size={14} className="absolute left-2 top-2.5 text-slate-400" />
                      <input 
                        type="url" 
                        className="w-full pl-8 p-2 border border-slate-300 rounded-sm text-sm"
                        placeholder="https://..."
                        value={newLawyer.imageUrl}
                        onChange={e => setNewLawyer({...newLawyer, imageUrl: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="bg-navy-900 text-white px-6 py-2 rounded-sm font-bold text-sm hover:bg-navy-800 transition-colors"
                  >
                    Adicionar
                  </button>
                </form>
              </div>

              <h3 className="font-bold text-lg text-navy-900 mb-4">Advogados Ativos ({lawyers.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lawyers.map(lawyer => (
                  <div key={lawyer.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex items-center gap-4">
                    <img src={lawyer.imageUrl} alt={lawyer.name} className="w-16 h-16 rounded-full object-cover border border-slate-100" />
                    <div className="flex-1">
                      <h4 className="font-bold text-navy-900">{lawyer.name}</h4>
                      <p className="text-xs text-slate-500">{lawyer.specialty}</p>
                      {lawyer.isCertified && <span className="text-[10px] bg-gold-100 text-gold-700 px-2 py-0.5 rounded mt-1 inline-block font-bold">Certificado</span>}
                    </div>
                    <button 
                      onClick={() => deleteLawyer(lawyer.id)}
                      className="text-red-400 hover:text-red-600 p-2 transition-colors"
                      title="Remover Advogado"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* REQUESTS LIST VIEW */
            filteredRequests.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
                <FileWarning size={64} strokeWidth={1} />
                <p className="mt-4 text-lg">Nenhuma solicitação encontrada nesta categoria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredRequests.map((req) => (
                  <div 
                    key={req.id} 
                    className={`bg-white border-l-4 rounded-r-md shadow-sm p-6 hover:shadow-md transition-all relative group ${
                      req.category === 'Urgência' ? 'border-red-500' : 
                      req.category === 'Agendamento' ? 'border-gold-500' :
                      req.category === 'Proposta' ? 'border-purple-500' :
                      'border-blue-500'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      
                      {/* User Info & Type */}
                      <div className="flex-1 pr-8">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase ${
                            req.category === 'Urgência' ? 'bg-red-100 text-red-700' : 
                            req.category === 'Agendamento' ? 'bg-gold-100 text-gold-700' :
                            req.category === 'Proposta' ? 'bg-purple-100 text-purple-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {req.category}
                          </span>
                          
                          {(req.type && req.category !== 'Agendamento') && (
                             <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-0.5 rounded uppercase">
                               {req.type}
                             </span>
                          )}

                          <span className="text-slate-400 text-xs flex items-center gap-1 ml-2">
                            <Clock size={12} /> {req.timestamp}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                          {req.name}
                        </h3>
                        
                        {/* Email Info for Contact/Proposal */}
                        {req.email && req.category !== 'Urgência' && (
                          <p className="text-sm text-slate-500 mt-0.5">{req.email}</p>
                        )}
                        
                        {/* Appointment Specifics */}
                        {req.category === 'Agendamento' && (
                          <div className="mt-2 text-sm text-slate-600 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                            <p><span className="font-bold text-navy-900">Advogado:</span> {req.lawyer}</p>
                            <p><span className="font-bold text-navy-900">Data:</span> {req.date} às {req.time}</p>
                          </div>
                        )}

                        {/* Message Body */}
                        {req.description && (
                           <div className={`mt-3 text-sm p-3 rounded border ${
                             req.category === 'Contato' ? 'bg-blue-50 border-blue-100 text-slate-700' : 
                             req.category === 'Proposta' ? 'bg-purple-50 border-purple-100 text-slate-700' :
                             'bg-slate-50 border-slate-100 text-slate-600 italic'
                           }`}>
                             {req.description}
                           </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col items-end gap-2">
                        {/* Delete Button - Immediate Delete */}
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteRequest(req.id);
                          }}
                          className="absolute top-4 right-4 text-slate-300 hover:text-red-600 transition-colors p-1"
                          title="Excluir notificação"
                        >
                          <X size={20} />
                        </button>

                        <div className="text-right mt-6 md:mt-0">
                          <span className="text-lg font-mono text-slate-700 flex items-center justify-end gap-2">
                            <Phone size={16} className="text-slate-400" />
                            {req.phone}
                          </span>
                        </div>
                        <a 
                          href={`https://wa.me/55${req.phone.replace(/\D/g, '')}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-sm font-bold text-sm transition-colors w-fit flex items-center gap-2"
                        >
                          Chamar no WhatsApp
                        </a>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>

        {/* Footer with Sync Tools */}
        <div className="bg-white border-t border-slate-200 p-4 shrink-0 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-1 text-xs text-yellow-600 bg-yellow-50 px-3 py-2 rounded border border-yellow-200 max-w-md">
            <AlertCircle size={16} className="shrink-0" />
            <p>Os dados são salvos apenas neste dispositivo. Para acessar em outro lugar, use <b>Exportar</b> e <b>Importar</b>.</p>
          </div>

          <div className="flex items-center gap-3">
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden" 
              accept=".json"
            />
            <button 
              onClick={handleImportClick}
              className="flex items-center gap-2 text-slate-600 hover:text-navy-900 font-bold text-sm px-3 py-2 border border-slate-300 rounded hover:bg-slate-50 transition-colors"
            >
              <Upload size={16} /> Importar
            </button>
            <button 
              onClick={handleExport}
              className="flex items-center gap-2 bg-navy-900 text-white hover:bg-navy-800 font-bold text-sm px-4 py-2 rounded transition-colors"
            >
              <Download size={16} /> Exportar Backup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;