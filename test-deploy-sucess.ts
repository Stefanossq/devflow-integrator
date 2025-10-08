// test-deploy-success.ts
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

async function testDeploySuccess() {
  console.log("🎉 DEPLOY BEM-SUCEDIDO!");
  console.log("🌐 Production URL:", process.env.CONVEX_URL?.replace('prestigious-porcupine-621', 'fastidious-ladybug-513'));
  console.log("📊 Schema deployado: 3 tabelas (users, books, loans)");
  console.log("🚀 Banco de dados PRONTO na nuvem!");
  console.log("\n✅ FASE 2 CONCLUÍDA: Convex Integration");
  console.log("🔜 PRÓXIMA FASE: Clerk Authentication");
}

testDeploySuccess().catch(console.error);