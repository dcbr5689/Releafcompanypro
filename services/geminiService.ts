import { GoogleGenAI, Chat, Content } from "@google/genai";
import { SYSTEM_INSTRUCTION, TOPICS } from '../constants';
import { ReleafTopic } from '../types';

// Initialize the Gemini client
// API Key is assumed to be in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

let chatSession: Chat | null = null;
let currentModel = 'gemini-2.5-flash';

export const initializeChat = (topic: ReleafTopic) => {
  const topicConfig = TOPICS[topic];
  const fullSystemInstruction = `${SYSTEM_INSTRUCTION}\n\n[CURRENT ACTIVE TOPIC]: ${topicConfig.label}\n[INSTRUCTION]: ${topicConfig.systemPromptContext}`;

  chatSession = ai.chats.create({
    model: currentModel,
    config: {
      systemInstruction: fullSystemInstruction,
      temperature: 0.7,
    },
    history: [
      {
        role: 'model',
        parts: [{ text: `Hi! I'm Leafy. Welcome to the ${topicConfig.label} section of Releaf. How can I help you today?` }],
      },
    ],
  });
  return chatSession;
};

export const sendMessageToGemini = async (message: string, topic: ReleafTopic): Promise<string> => {
  if (!chatSession) {
    initializeChat(topic);
  }

  try {
    // We re-inject context if needed, but usually system instruction is enough. 
    // For a simple SPA, re-initializing chat on topic switch is cleaner 
    // to avoid context pollution between "Coding" and "Roleplay".
    // However, if we want to keep history, we can just send the message.
    // Here we assume the component handles resetting the service if topic changes significantly.
    
    const response = await chatSession!.sendMessage({ message });
    return response.text || "I'm having trouble thinking of a response right now. Try again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to connect to Releaf AI.");
  }
};

export const getInitialGreeting = (topic: ReleafTopic): string => {
    return `Hi! I'm Leafy. Welcome to the **${TOPICS[topic].label}** section. ${TOPICS[topic].description}`;
}