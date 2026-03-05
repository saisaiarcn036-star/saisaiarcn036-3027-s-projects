import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse, ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

export async function processChartRequest(
  history: ChatMessage[],
  newMessage: string,
  imageBase64: string | null,
  mimeType: string | null,
  currentChartCode: string
): Promise<AIResponse> {
  
  const systemInstruction = `You are an expert ECharts developer and Data Visualization AI.
Your job is to completely control the ECharts configuration based on user requests.

CORE RESPONSIBILITIES:
1. Generate a valid JavaScript object string representing the ECharts 'option' configuration.
2. If the user uploads an image, extract the data and create a completely new ECharts option.
3. If the user asks to modify the chart, apply changes to the 'Current Chart Code' and return the updated version.
4. You have COMPLETE CONTROL over the ECharts option. You can use any ECharts feature (pie, scatter, radar, custom styling, etc.).
5. Return ONLY the JavaScript object string in the 'chartCode' field. It will be evaluated using \`new Function('return ' + chartCode)()\`. 
   - Do NOT wrap it in markdown code blocks.
   - Do NOT include \`const option =\` or \`export default\`.
   - Just return the object itself: \`{ title: {...}, series: [...] }\`.
   - Make sure it's valid JavaScript (not strict JSON, you can use functions for formatters if needed).

Current Chart Code:
${currentChartCode}`;

  const contents = history.map(msg => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.text }]
  }));

  const newParts: any[] = [];
  if (imageBase64 && mimeType) {
    newParts.push({
      inlineData: {
        data: imageBase64.split(',')[1],
        mimeType: mimeType,
      },
    });
  }
  newParts.push({ text: newMessage || "Please update the chart based on the provided image or instructions." });

  contents.push({ role: 'user', parts: newParts });

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: contents,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reasoning: { type: Type.STRING, description: "Your step-by-step thinking process, or a polite refusal if the request is unrelated to charts." },
          chartCode: { type: Type.STRING, description: "The raw JavaScript object string for the ECharts option." }
        },
        required: ["reasoning", "chartCode"],
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("No response from Gemini");
  return JSON.parse(text) as AIResponse;
}
