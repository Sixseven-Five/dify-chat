import { GoogleGenAI, Type, SchemaType } from "@google/genai";
import { FormDataState, ChatMessage } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Executes the "Workflow" by processing form data and returning a structured JSON response.
 */
export const runWorkflow = async (formData: FormDataState): Promise<string> => {
  try {
    const prompt = `
      Analyze the following input data provided by a user in a workflow form.
      
      Input Data:
      - Short Text: "${formData.textInput}"
      - Long Paragraph: "${formData.paragraphInput}"
      - Selected Option: "${formData.selectInput}"
      - Numeric Value: ${formData.numberInput}
      - Single File Attached: ${formData.singleFile ? formData.singleFile.name : 'None'}
      - File List Count: ${formData.fileList.length}

      Task:
      Please process this information and return a JSON object. 
      The JSON should summarize the input, detect the sentiment of the paragraph, 
      and categorize the request based on the inputs.
      
      Format the output as pure JSON.
    `;

    // If there are images, we would handle them as parts here. 
    // For this demo, we are focusing on text processing of the form metadata 
    // to simulate the "Workflow" output shown in the screenshot.
    
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        // We define a loose schema to ensure valid JSON but allow flexibility
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            sentiment: { type: Type.STRING },
            category: { type: Type.STRING },
            processed_data: {
              type: Type.OBJECT,
              properties: {
                 text: { type: Type.STRING },
                 paragraph: { type: Type.STRING }
              }
            }
          }
        }
      }
    });

    return response.text || "{}";
  } catch (error) {
    console.error("Workflow Error:", error);
    throw error;
  }
};

/**
 * Manages a Chat Session.
 * We return the chat object to be used by the UI for sending messages.
 */
export const createChatSession = (formData: FormDataState) => {
  const context = `
    You are a helpful AI assistant in a "Chatflow" context.
    
    The user has pre-configured the following context for this conversation:
    1. Context Subject: "${formData.textInput}"
    2. detailed Description: "${formData.paragraphInput}"
    3. Category: "${formData.selectInput}"
    4. Complexity Level: ${formData.numberInput}
    
    Please answer questions specifically related to this context. 
    If the user asks about the files, acknowledge that ${formData.fileList.length + (formData.singleFile ? 1 : 0)} files were attached to the context.
  `;

  return ai.chats.create({
    model: MODEL_NAME,
    config: {
      systemInstruction: context,
    },
  });
};
