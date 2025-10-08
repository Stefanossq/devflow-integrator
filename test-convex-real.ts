// test-convex-real.ts
import * as dotenv from 'dotenv';
import { RealConvexAdapter } from './src/adapters/convex-adapter';

dotenv.config();

async function testConvexReal() {
  const convexUrl = process.env.CONVEX_URL;
  const convexDeployment = process.env.CONVEX_DEPLOYMENT;
  
  if (!convexUrl || !convexDeployment) {
    console.error("❌ Variáveis do Convex não configuradas");
    console.log("CONVEX_URL:", convexUrl);
    console.log("CONVEX_DEPLOYMENT:", convexDeployment);
    return;
  }

  console.log("🧪 TESTANDO CONVEX REAL...");
  console.log("🏷️ Deployment:", convexDeployment);
  console.log("🌐 URL:", convexUrl);
  
  const convexAdapter = new RealConvexAdapter(convexUrl);

  // Mock do blueprint baseado na resposta REAL do Gemini
  const mockBlueprint = {
    databaseSchema: {
      tables: [
        {
          name: "users",
          columns: [
            { name: "id", type: "UUID", primaryKey: true },
            { name: "name", type: "VARCHAR(255)", notNull: true },
            { name: "email", type: "VARCHAR(255)", unique: true, notNull: true },
            { name: "passwordHash", type: "TEXT", notNull: true },
            { name: "role", type: "ENUM", notNull: true }
          ]
        },
        {
          name: "books", 
          columns: [
            { name: "id", type: "UUID", primaryKey: true },
            { name: "title", type: "VARCHAR(255)", notNull: true },
            { name: "author", type: "VARCHAR(255)", notNull: true },
            { name: "isbn", type: "VARCHAR(20)", unique: true, notNull: true },
            { name: "availableCopies", type: "INTEGER", notNull: true }
          ]
        },
        {
          name: "loans",
          columns: [
            { name: "id", type: "UUID", primaryKey: true },
            { name: "bookId", type: "UUID", notNull: true },
            { name: "userId", type: "UUID", notNull: true },
            { name: "loanDate", type: "TIMESTAMP", notNull: true },
            { name: "dueDate", type: "TIMESTAMP", notNull: true },
            { name: "status", type: "ENUM", notNull: true }
          ]
        }
      ]
    }
  };

  console.log("\n📦 Blueprint para teste:");
  console.log("- Tabelas:", mockBlueprint.databaseSchema.tables.map((t: any) => t.name));
  
  const result = await convexAdapter.setupDatabase(mockBlueprint);
  
  console.log("\n📊 RESULTADO CONVEX:");
  console.log("✅ Sucesso:", result.success);
  console.log("📝 Mensagem:", result.message);
  
  if (result.success) {
    console.log("🗃️ Tabelas geradas:", result.tables);
    console.log("🔗 Conexão:", result.connection);
    console.log("🏷️ Deployment:", result.deployment);
    
    console.log("\n🎉 CONVEX REAL CONFIGURADO COM SUCESSO!");
    
    // Mostrar preview do schema
    const fs = require('fs');
    const path = require('path');
    const schemaPath = path.join(process.cwd(), 'convex', 'schema.ts');
    
    if (fs.existsSync(schemaPath)) {
      console.log("\n📄 Schema gerado em convex/schema.ts");
      console.log("👉 Execute: Get-Content convex/schema.ts");
    }
  } else {
    console.log("❌ Erro:", result.error);
  }
}

testConvexReal().catch(console.error);