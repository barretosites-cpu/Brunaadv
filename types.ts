import { LucideIcon } from 'lucide-react';

export interface SectionProps {
  id?: string;
  className?: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  fullText: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: number;
  title: string;
  summary: string;
  date: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}