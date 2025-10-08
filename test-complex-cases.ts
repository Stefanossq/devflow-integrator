// test-complex-cases.ts
import * as dotenv from 'dotenv';

// Carregar do .env.local
dotenv.config({ path: '.env.local' });

// Importar DEPOIS de carregar .env
import { DevFlowOrchestrator } from './src/core/orchestrator';

async function testComplexCases() {
  console.log("🔍 Verificando variáveis...");
  
  const geminiApiKey = process.env.GEMINI_API_KEY;
  const convexUrl = process.env.CONVEX_URL;
  
  console.log("GEMINI_API_KEY:", geminiApiKey ? "✅" : "❌");
  console.log("CONVEX_URL:", convexUrl ? "✅" : "❌");
  
  if (!geminiApiKey || !convexUrl) {
    console.error("❌ Variáveis faltando!");
    return;
  }

  console.log("\n🧪 TESTANDO CASOS COMPLEXOS...");
  
  const orchestrator = new DevFlowOrchestrator(geminiApiKey, convexUrl);
  
  const testCases = [
    "Sistema de e-commerce com produtos, categorias, carrinho, pedidos, usuários e pagamentos",
    "Plataforma de blog com posts, comentários, tags, autores, moderadores e categorias",
    "Sistema de reservas de hotel com quartos, clientes, reservas, pagamentos e avaliações"
  ];
  
  for (const requirements of testCases) {
    console.log(`\n🚀 CASO: ${requirements}`);
    console.log("=" .repeat(60));
    
    const startTime = Date.now();
    const result = await orchestrator.executeProject(requirements);
    const executionTime = Date.now() - startTime;
    
    console.log(`⏱️  Tempo: ${executionTime}ms`);
    console.log("✅ Sucesso:", result.success);
    
    if (result.success) {
      console.log("📊 Resultado:");
      console.log("   - Tabelas:", result.database?.tables?.length || 0);
      console.log("   - Nomes:", result.database?.tables?.join(', ') || 'N/A');
      
      // Ver schema gerado
      if (result.database?.schema) {
        console.log("   - Schema: ✅ Gerado em convex/schema.ts");
      }
    } else {
      console.log("❌ Erro:", result.error);
    }
    
    console.log("-".repeat(60));
    
    // Pequena pausa entre testes
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  
  console.log("\n🎉 TODOS OS TESTES COMPLEXOS CONCLUÍDOS!");
}

testComplexCases().catch(console.error);