import * as dotenv from 'dotenv';

// Carregar variáveis de ambiente
dotenv.config();

async function testGeminiOnly() {
  const geminiApiKey = process.env.GEMINI_API_KEY;
  
  if (!geminiApiKey) {
    console.error('❌ GEMINI_API_KEY não encontrada no .env');
    console.log('💡 Verifique se o arquivo .env existe e tem: GEMINI_API_KEY=sua_chave_aqui');
    return;
  }

  console.log('✅ API Key encontrada!');
  
  // Importar e testar Gemini diretamente
  const { GoogleGenerativeAI } = require('@google/generative-ai');
  
  const genAI = new GoogleGenerativeAI(geminiApiKey);
  
  // USAR MODELOS ATUAIS - tentar diferentes versões
  const modelsToTry = [
    'gemini-2.5-flash',  // Modelo mais recente e rápido
    'gemini-2.5-pro',    // Modelo mais avançado
    'gemini-pro'         // Tentar versão antiga também
  ];

  for (const modelName of modelsToTry) {
    console.log(`\n🧪 Tentando modelo: ${modelName}...`);
    
    try {
      const model = genAI.getGenerativeModel({ model: modelName });

      const prompt = 'Gere um blueprint JSON simples para um sistema de biblioteca com livros e usuários. Retorne APENAS JSON no formato: {"databaseSchema": "...", "apis": ["..."], "frontendStructure": "...", "authConfig": "..."}';
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      console.log(`✅ SUCESSO com modelo ${modelName}!`);
      console.log('📄 Resposta do Gemini:');
      console.log(text);
      
      // Tentar extrair JSON
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          console.log('🎯 JSON extraído:');
          console.log(JSON.parse(jsonMatch[0]));
        }
      } catch (parseError) {
        console.log('⚠️ Não consegui extrair JSON, mas a API respondeu!');
      }
      
      break; // Se um modelo funcionar, para aqui
      
    } catch (error: any) {
      console.log(`❌ Modelo ${modelName} falhou: ${error.message}`);
      
      // Continuar para o próximo modelo
      if (modelName !== modelsToTry[modelsToTry.length - 1]) {
        console.log('🔄 Tentando próximo modelo...');
      } else {
        console.log('\n💡 SOLUÇÃO:');
        console.log('1. Verifique os modelos disponíveis em: https://ai.google.dev/gemini-api/docs/models');
        console.log('2. Atualize o pacote: npm update @google/generative-ai');
        console.log('3. Use gemini-1.5-flash ou gemini-1.5-pro');
      }
    }
  }
}

testGeminiOnly().catch(console.error);