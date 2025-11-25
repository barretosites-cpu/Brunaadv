import { Scale, Users, Briefcase, Heart, Building2, ShieldCheck, FileText, UserCheck } from 'lucide-react';
import { PracticeArea, FAQItem, Testimonial, BlogPost } from './types';

// Updated image to a professional woman in formal wear.
export const BRUNA_IMAGE_URL = "https://media.licdn.com/dms/image/v2/D4D03AQHL92C6as088Q/profile-displayphoto-shrink_200_200/B4DZZlIEgbGwAY-/0/1745453338332?e=1765411200&v=beta&t=E7mcwSIudubi7Cl4NJ_h3Zi_Nr7vI8y8DEHuHRcPZZc";

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'civil',
    title: 'Direito Civil',
    icon: Scale,
    description: 'Resolução de conflitos, indenizações e responsabilidade civil.',
    fullText: 'Atuação completa e especializada em Direito Civil. Defendemos seus interesses em ações de indenização por danos morais e materiais, responsabilidade civil, direito das obrigações, questões de posse e propriedade, conflitos de vizinhança e execução de títulos. Nosso foco é garantir a proteção do seu patrimônio e a reparação justa de danos.'
  },
  {
    id: 'familia',
    title: 'Direito de Família',
    icon: Users,
    description: 'Divórcios, guarda, pensão alimentícia e inventários.',
    fullText: 'Tratamento humanizado em questões delicadas como divórcio, união estável, guarda de filhos, regulamentação de visitas, pensão alimentícia, partilha de bens e inventários.'
  },
  {
    id: 'trabalhista',
    title: 'Direito Trabalhista',
    icon: Briefcase,
    description: 'Defesa dos direitos de empregados e empregadores.',
    fullText: 'Assessoria tanto para reclamantes quanto para reclamadas. Cálculos rescisórios, reconhecimento de vínculo, horas extras, assédio moral e defesa em ações trabalhistas.'
  },
  {
    id: 'previdenciario',
    title: 'Direito Previdenciário',
    icon: Heart,
    description: 'Aposentadorias, auxílios e benefícios do INSS.',
    fullText: 'Planejamento previdenciário, requerimento de aposentadorias (idade, tempo de contribuição, especial), auxílio-doença, BPC/LOAS e revisões de benefícios.'
  },
  {
    id: 'empresarial',
    title: 'Direito Empresarial',
    icon: Building2,
    description: 'Consultoria jurídica para empresas e startups.',
    fullText: 'Apoio legal na constituição de empresas, elaboração de contratos sociais, fusões e aquisições, recuperação de crédito e blindagem patrimonial.'
  },
  {
    id: 'consumidor',
    title: 'Defesa do Consumidor',
    icon: UserCheck,
    description: 'Proteção contra práticas abusivas e danos.',
    fullText: 'Ações contra cobranças indevidas, negativação injusta, problemas com planos de saúde, companhias aéreas e vícios de produtos ou serviços.'
  },
  {
    id: 'contratos',
    title: 'Contratos',
    icon: FileText,
    description: 'Elaboração, revisão e análise contratual.',
    fullText: 'Segurança jurídica através da análise minuciosa de contratos de compra e venda, locação, prestação de serviços e parcerias comerciais.'
  },
  {
    id: 'mediacao',
    title: 'Mediação',
    icon: ShieldCheck,
    description: 'Soluções extrajudiciais e acordos.',
    fullText: 'Busca por soluções rápidas e econômicas através da mediação e conciliação, evitando o desgaste de processos judiciais longos.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Carlos Mendes",
    role: "Empresário",
    text: "A Dra. Bruna foi excepcional na reestruturação jurídica da minha empresa. Profissionalismo e clareza em cada etapa."
  },
  {
    id: 2,
    name: "Mariana Souza",
    role: "Professora",
    text: "Busquei o escritório para um caso de família muito delicado. O atendimento humanizado fez toda a diferença. Recomendo de olhos fechados."
  },
  {
    id: 3,
    name: "Roberto Campos",
    role: "Engenheiro",
    text: "Consegui minha aposentadoria graças à competência da equipe. Explicaram tudo e cumpriram os prazos prometidos."
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Como funciona a consulta jurídica?",
    answer: "A consulta pode ser presencial ou online. Analisamos seu caso detalhadamente, esclarecemos dúvidas e traçamos a melhor estratégia jurídica."
  },
  {
    question: "A advogada atende online?",
    answer: "Sim! Realizamos atendimentos por videoconferência para todo o Brasil, com a mesma qualidade e segurança do presencial."
  },
  {
    question: "Quanto custa uma ação judicial?",
    answer: "Os honorários variam conforme a complexidade do caso e a tabela da OAB. Tudo é transparente e formalizado em contrato antes de iniciarmos."
  },
  {
    question: "O escritório atende em outras cidades?",
    answer: "Sim, através do processo eletrônico e atendimento digital, atuamos em diversas comarcas pelo país."
  },
  {
    question: "Quais documentos devo levar na primeira consulta?",
    answer: "Documentos pessoais (RG, CPF), comprovante de residência e todos os documentos relacionados ao seu caso (contratos, notificações, provas)."
  },
  {
    question: "Como posso acompanhar meu processo?",
    answer: "Enviamos relatórios periódicos de andamento e disponibilizamos um canal direto via WhatsApp para atualizações."
  },
  {
    question: "Vocês trabalham com êxito (pagar só no final)?",
    answer: "Depende da natureza da ação (comum em causas trabalhistas e previdenciárias). Analisamos caso a caso na consulta inicial."
  },
  {
    question: "Quanto tempo demora um processo?",
    answer: "O tempo varia conforme o judiciário e a complexidade. Nós trabalhamos com agilidade para garantir a maior rapidez possível."
  },
  {
    question: "É possível fazer um acordo extrajudicial?",
    answer: "Sempre que possível, priorizamos acordos para resolver o conflito de forma mais rápida e menos custosa para o cliente."
  },
  {
    question: "O sigilo é garantido?",
    answer: "Absolutamente. A ética e o sigilo profissional são pilares fundamentais da nossa atuação."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Como funciona a guarda compartilhada?",
    summary: "Entenda os direitos e deveres dos pais e como o juiz decide o melhor interesse da criança neste modelo de guarda.",
    date: "10 Out 2025",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    title: "Direitos do trabalhador demitido",
    summary: "Foi demitido sem justa causa? Saiba exatamente quais verbas rescisórias você tem direito a receber.",
    date: "25 Set 2025",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    title: "Como revisar um contrato antes de assinar",
    summary: "Cláusulas abusivas podem trazer dores de cabeça. Veja o que observar antes de firmar qualquer compromisso.",
    date: "15 Set 2025",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    title: "Aposentadoria: principais tipos e requisitos",
    summary: "As regras mudaram. Confira o guia atualizado sobre idade mínima e tempo de contribuição.",
    date: "02 Set 2025",
    image: "https://images.unsplash.com/photo-1516733968668-dbdce39c4651?auto=format&fit=crop&q=80&w=600"
  }

];