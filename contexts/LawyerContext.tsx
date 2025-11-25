import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { BRUNA_IMAGE_URL } from '../constants';

// Default Lucas Image
const LUCAS_IMAGE_URL = "https://media.licdn.com/dms/image/v2/D4D03AQErOJKUAwNmcg/profile-displayphoto-shrink_200_200/B4DZZK3hJFG4AY-/0/1745012790269?e=1765411200&v=beta&t=C2h7UizWvXVoXDOM-hNa66KxGs3WQ_nQe9CwQhUXcJo";

export interface Lawyer {
  id: string;
  name: string;
  specialty: string;
  imageUrl: string;
  isCertified?: boolean; 
}

interface LawyerContextType {
  lawyers: Lawyer[];
  addLawyer: (lawyer: Omit<Lawyer, 'id'>) => void;
  deleteLawyer: (id: string) => void;
}

const LawyerContext = createContext<LawyerContextType | undefined>(undefined);

export const LawyerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lawyers, setLawyers] = useState<Lawyer[]>(() => {
    const saved = localStorage.getItem('lawyers_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing lawyers data", e);
      }
    }
    // Default initial state
    return [
      {
        id: 'bruna',
        name: 'Dra. Bruna Gabriele',
        specialty: 'Cível, Família e Criminal',
        imageUrl: BRUNA_IMAGE_URL,
        isCertified: true
      },
      {
        id: 'lucas',
        name: 'Dr. Lucas Moya',
        specialty: 'Trabalhista e Empresarial',
        imageUrl: LUCAS_IMAGE_URL
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('lawyers_data', JSON.stringify(lawyers));
  }, [lawyers]);

  const addLawyer = (lawyer: Omit<Lawyer, 'id'>) => {
    const newLawyer = { ...lawyer, id: Math.random().toString(36).substr(2, 9) };
    setLawyers(prev => [...prev, newLawyer]);
  };

  const deleteLawyer = (id: string) => {
    setLawyers(prev => prev.filter(l => l.id !== id));
  };

  return (
    <LawyerContext.Provider value={{ lawyers, addLawyer, deleteLawyer }}>
      {children}
    </LawyerContext.Provider>
  );
};

export const useLawyer = () => {
  const context = useContext(LawyerContext);
  if (!context) {
    throw new Error('useLawyer must be used within a LawyerProvider');
  }
  return context;
};