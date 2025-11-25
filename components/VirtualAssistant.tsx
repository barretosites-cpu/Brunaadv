import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, MinusCircle, Loader2 } from 'lucide-react';
import { streamGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const VirtualAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Olá! Sou o Assistente Virtual da Bruna Advocacia. Como posso ajudar você hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isMinimized]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      // Add a temporary placeholder for streaming
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      const streamResult = await streamGeminiResponse(
        messages.map(m => ({ role: m.role, text: m.text })), // History excluding current empty model msg
        userMessage
      );

      let fullText = '';
      
      for await (const chunk of streamResult) {
         const chunkText = chunk.text();
         fullText += chunkText;
         
         setMessages(prev => {
            const newHistory = [...prev];
            newHistory[newHistory.length - 1].text = fullText;
            return newHistory;
         });
      }

    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Desculpe, tive um problema momentâneo. Poderia tentar novamente ou nos chamar no WhatsApp?' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-navy-900 text-gold-500 p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center justify-center border-2 border-gold-500"
      >
        <MessageSquare size={28} />
        <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
      </button>
    );
  }

  return (
    <div className={`fixed z-50 transition-all duration-300 shadow-2xl overflow-hidden bg-white
      ${isMinimized 
        ? 'bottom-6 right-6 w-72 h-14 rounded-t-lg rounded-b-lg cursor-pointer hover:bg-slate-50' 
        : 'bottom-0 right-0 md:bottom-6 md:right-6 w-full md:w-80 h-[500px] md:rounded-xl'
      }`}
    >
      {/* Header */}
      <div 
        className="bg-navy-900 p-4 flex justify-between items-center cursor-pointer"
        onClick={() => isMinimized && setIsMinimized(false)}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <h3 className="text-white font-bold text-sm">Assistente Bruna</h3>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <button onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }} className="hover:text-white">
            <MinusCircle size={18} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="hover:text-white">
            <X size={18} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Chat Area */}
          <div className="flex-1 h-[380px] overflow-y-auto p-4 bg-slate-50 flex flex-col gap-3">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-navy-800 text-white self-end rounded-br-none' 
                    : 'bg-white text-slate-700 border border-slate-200 self-start rounded-bl-none shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {isLoading && messages[messages.length - 1].text === '' && (
              <div className="self-start bg-white p-3 rounded-lg shadow-sm border border-slate-200">
                <Loader2 className="animate-spin text-gold-500" size={16} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Digite sua dúvida..."
              className="flex-1 border border-slate-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-navy-900"
              disabled={isLoading}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-gold-600 text-white p-2 rounded-sm hover:bg-gold-500 disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default VirtualAssistant;
