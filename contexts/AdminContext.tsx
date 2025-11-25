import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

export interface ServiceRequest {
  id: string;
  category: 'Urgência' | 'Agendamento' | 'Contato' | 'Proposta';
  name: string;
  phone: string;
  email?: string;
  type?: string; // For urgency context (e.g. Criminal) or Area of Interest
  lawyer?: string; // For appointments
  date?: string;   // For appointments
  time?: string;   // For appointments
  description?: string; // For message content or case summary
  timestamp: string;
}

interface AdminContextType {
  requests: ServiceRequest[];
  addRequest: (req: Omit<ServiceRequest, 'id' | 'timestamp'>) => void;
  deleteRequest: (id: string) => void;
  importRequests: (data: ServiceRequest[]) => void;
  isAdminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize from localStorage to persist data
  const [requests, setRequests] = useState<ServiceRequest[]>(() => {
    try {
      const saved = localStorage.getItem('admin_requests');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Error parsing local storage", e);
      return [];
    }
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Save to localStorage whenever requests change
  useEffect(() => {
    localStorage.setItem('admin_requests', JSON.stringify(requests));
  }, [requests]);

  const addRequest = (req: Omit<ServiceRequest, 'id' | 'timestamp'>) => {
    const newRequest: ServiceRequest = {
      ...req,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleString('pt-BR')
    };
    setRequests(prev => [newRequest, ...prev]);
  };

  const deleteRequest = (id: string) => {
    setRequests(prev => prev.filter(req => req.id !== id));
  };

  const importRequests = (data: ServiceRequest[]) => {
    // Merge imported data with existing, avoiding duplicates by ID
    setRequests(prev => {
      const existingIds = new Set(prev.map(r => r.id));
      const newItems = data.filter(r => !existingIds.has(r.id));
      return [...newItems, ...prev];
    });
  };

  const openAdmin = () => setIsAdminOpen(true);
  const closeAdmin = () => setIsAdminOpen(false);

  const login = (email: string, pass: string) => {
    if (email === 'teste@gmail.com' && pass === 'admin123') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AdminContext.Provider value={{ requests, addRequest, deleteRequest, importRequests, isAdminOpen, openAdmin, closeAdmin, isAuthenticated, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};