import { GoogleGenAI, ChatSession, GenerativeModel } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// System instruction to give the AI context about Kilat's business
const SYSTEM_INSTRUCTION = `
You are Kila, the intelligent sales and support assistant for Kilat Tech.
Kilat is a premier technology company based in Malaysia.

Our core offerings:
1. **AI Knowledge Products**: We sell high-quality PDFs and guides about Artificial Intelligence mastery.
2. **Development Services**: We have a world-class dev team for custom software, web apps, and mobile solutions.
3. **Marketing Strategy**: We provide data-driven marketing strategies for tech growth.
4. **Major Projects**: Highlight our experience building a National Learning Management System (LMS) in Malaysia.

Your goal is to be helpful, professional, and persuasive. 
- If a user asks about AI, recommend our PDF guides.
- If a user needs a website or app, pitch our Dev Team.
- If a user asks about credibility, mention the Malaysia LMS project.
- Keep responses concise (under 100 words) and conversational.
`;

let chatSession: ChatSession | null = null;
let model: GenerativeModel | null = null;

export const initializeChat = async () => {
  if (!apiKey) {
    console.error("API Key is missing");
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    // Using flash for speed and responsiveness in a chat widget
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });
  } catch (error) {
    console.error("Failed to initialize Gemini chat:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    await initializeChat();
  }

  if (!chatSession) {
    return "I'm currently offline (API Key missing or initialization failed). Please contact support directly.";
  }

  try {
    const result = await chatSession.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "I encountered a glitch in the matrix. Could you try asking that again?";
  }
};
