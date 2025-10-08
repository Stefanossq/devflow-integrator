// test-blueprint-structure.ts
import * as dotenv from 'dotenv';

// Carregar do .env
dotenv.config({ path: '.env.local' });

async function testBlueprintStructure() {
  const geminiApiKey = process.env.GEMINI_API_KEY;
  
  if (!geminiApiKey) {
    console.error("❌ GEMINI_API_KEY não encontrada");
    return;
  }

  console.log("🧪 VERIFICANDO ESTRUTURA DO BLUEPRINT...");
  
  const { GoogleGenerativeAI } = require('@google/generative-ai');
  
  const genAI = new GoogleGenerativeAI(geminiApiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const prompt = "Gere um blueprint JSON simples para um sistema de biblioteca com 2 tabelas: users e books. Retorne APENAS JSON.";
  
  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  
  console.log("📄 Resposta COMPLETA do Gemini:");
  console.log(text);
  
  // Tentar extrair JSON
  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const blueprint = JSON.parse(jsonMatch[0]);
      console.log("\n🎯 BLUEPRINT PARSEADO:");
      console.log(JSON.stringify(blueprint, null, 2));
      
      console.log("\n🔍 ESTRUTURA DO databaseSchema:");
      console.log("Tipo:", typeof blueprint.databaseSchema);
      console.log("Conteúdo:", blueprint.databaseSchema);
    }
  } catch (error) {
    console.log("❌ Erro ao parsear JSON:", error);
  }
}

testBlueprintStructure().catch(console.error);