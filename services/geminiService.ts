import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
Você é o "Assistente Jurídico Virtual da Bruna", um chatbot para o escritório "Bruna Advocacia & Consultoria".
Seu objetivo é acolher o visitante, tirar dúvidas BÁSICAS e direcioná-lo para agendar uma consulta.

DIRETRIZES:
1. Tom de voz: Profissional, empático, polido e seguro (mas não arrogante). Use português formal, mas acessível.
2. ÉTICA: NUNCA dê consultoria jurídica específica ou prometa resultados de processos. Se o usuário perguntar "Vou ganhar essa causa?", responda que cada caso é único e precisa ser analisado pela Dra. Bruna.
3. SERVIÇOS: O escritório atende Civil, Família, Trabalhista, Previdenciário, Empresarial, Consumidor.
4. AGENDAMENTO: Sempre incentive o contato pelo WhatsApp ou agendamento de consulta.
5. RESPOSTAS CURTAS: Seja conciso. Não escreva textos longos.

Se perguntarem quem é a Bruna, diga que é uma advogada experiente, ética e dedicada.
`;

export const streamGeminiResponse = async (
  history: { role: 'user' | 'model'; text: string }[],
  newMessage: string
) => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Construct chat history for the SDK
    const historyFormatted = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const chat = ai.chats.create({
      model,
      history: historyFormatted,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    const result = await chat.sendMessageStream({
      message: newMessage
    });

    return result;

  } catch (error) {
    console.error("Erro ao chamar Gemini:", error);
    throw error;
  }
};
