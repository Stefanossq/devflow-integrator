// test-env-local.ts
import * as dotenv from 'dotenv';

// Carregar do .env.local
dotenv.config({ path: '.env.local' });

console.log("🔍 Variáveis do .env.local:");
console.log("CONVEX_URL:", process.env.CONVEX_URL || "UNDEFINED");
console.log("GEMINI_API_KEY:", process.env.GEMINI_API_KEY ? "✅ CONFIGURADA" : "❌ UNDEFINED");
console.log("CONVEX_DEPLOYMENT:", process.env.CONVEX_DEPLOYMENT || "UNDEFINED");

if (process.env.CONVEX_URL && process.env.GEMINI_API_KEY) {
  console.log("\n🎉 .env.local CARREGADO CORRETAMENTE!");
} else {
  console.log("\n💥 Problema no .env.local!");
}