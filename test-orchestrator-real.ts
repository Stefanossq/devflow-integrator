import * as dotenv from 'dotenv';

// Carregar .env PRIMEIRO
dotenv.config();

// Importar DEPOIS de carregar .env
import { DevFlowOrchestrator } from './src/core/orchestrator';

async function testOrchestratorReal() {
  console.log("🔍 Verificando variáveis de ambiente...");
  
  const geminiApiKey = process.env.GEMINI_API_KEY;
  const convexUrl = process.env.CONVEX_URL;
  
  console.log("GEMINI_API_KEY:", geminiApiKey ? "✅ Configurada" : "❌ Faltando");
  console.log("CONVEX_URL:", convexUrl ? "✅ Configurada" : "❌ Faltando");
  
  if (!geminiApiKey || !convexUrl) {
    console.error("❌ Variáveis de ambiente faltando!");
    return;
  }

  console.log("\n🧪 CRIANDO ORCHESTRATOR COM VARIÁVEIS REAIS...");
  
  // AGORA passando as variáveis corretamente para o orchestrator
  const orchestrator = new DevFlowOrchestrator(geminiApiKey, convexUrl);
  
  const requirements = "Sistema de biblioteca simples com usuários e livros";
  
  console.log("🚀 EXECUTANDO ORCHESTRATOR...");
  console.log("📋 Requirements:", requirements);
  
  const result = await orchestrator.executeProject(requirements);
  
  console.log("\n📊 RESULTADO FINAL:");
  console.log("✅ Sucesso:", result.success);
  
  if (result.success) {
    console.log("🎉 ORCHESTRATOR FUNCIONANDO!");
    console.log("📝 Blueprint gerado:", result.blueprint ? "✅" : "❌");
    console.log("🗄️ Convex configurado:", result.database ? "✅" : "❌");
    console.log("🔐 Auth configurado:", result.auth ? "✅" : "❌");
    
    if (result.database) {
      console.log("📊 Detalhes do Convex:");
      console.log("   - Tabelas:", result.database.tables);
      console.log("   - Mensagem:", result.database.message);
    }
  } else {
    console.log("❌ Erro:", result.error);
  }
}

testOrchestratorReal().catch(console.error);