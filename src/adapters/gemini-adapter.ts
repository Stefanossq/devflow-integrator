// src/adapters/gemini-adapter.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiAdapter {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  }

  async generateBlueprint(requirements: string): Promise<any> {
    const prompt = `
    Como arquiteto de software senior, gere um blueprint JSON para: ${requirements}

    RETORNE APENAS JSON no formato:
    {
      "databaseSchema": "schema SQL ou NoSQL",
      "apis": ["lista de endpoints"],
      "frontendStructure": "descrição das páginas",
      "authConfig": "configuração de autenticação"
    }

    Seja específico e técnico.
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extrair JSON da resposta
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error("JSON não encontrado na resposta");
    } catch (error) {
      console.error("Erro Gemini:", error);
      throw error;
    }
  }
}