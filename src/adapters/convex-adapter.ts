// src/adapters/convex-adapter.ts
import * as fs from 'fs';
import * as path from 'path';

export class RealConvexAdapter {
  private convexUrl: string;

  constructor(convexUrl: string) {
    this.convexUrl = convexUrl;
  }

  async setupDatabase(blueprint: any): Promise<any> {
    console.log("🗄️ Configurando Convex REAL...");
    console.log("📍 Convex URL:", this.convexUrl);
    
    try {
      // 1. Debug: ver estrutura do blueprint
      console.log("🔍 Estrutura do blueprint recebido:");
      console.log("databaseSchema:", blueprint.databaseSchema);
      
      // 2. Gerar schema Convex
      const convexSchema = this.generateConvexSchema(blueprint.databaseSchema);
      console.log("📄 Schema Convex gerado");
      
      // 3. Salvar arquivo schema.ts
      await this.saveSchemaFile(convexSchema);
      console.log("💾 Arquivo schema.ts salvo");
      
      return {
        success: true,
        schema: convexSchema,
        tables: this.extractTableNames(blueprint.databaseSchema),
        message: "Convex configurado com sucesso!"
      };
      
    } catch (error) {
      console.error("❌ Erro no Convex:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Erro desconhecido no Convex"
      };
    }
  }

  private generateConvexSchema(databaseSchema: any): string {
    console.log("🔧 Gerando schema Convex...");
    
    let tables: any[] = [];
    
    if (Array.isArray(databaseSchema?.tables)) {
      tables = databaseSchema.tables;
    } else if (Array.isArray(databaseSchema)) {
      tables = databaseSchema;
    } else {
      console.log("⚠️ Estrutura desconhecida, criando tabelas padrão");
      tables = [
        {
          name: "users",
          columns: [
            { name: "id", type: "UUID", primaryKey: true },
            { name: "name", type: "VARCHAR", notNull: true },
            { name: "email", type: "VARCHAR", unique: true }
          ]
        }
      ];
    }

    console.log(`📊 Gerando schema para ${tables.length} tabelas`);

    const tablesCode = tables.map((table: any) => {
      const tableName = table.name;
      const fields = (table.columns || []).map((col: any) => {
        const fieldType = this.mapTypeToConvex(col.type, col.name);
        // CORRETO: Apenas vírgula no final, sem comentários
        return `  ${col.name}: ${fieldType},`;
      }).join('\n');
      
      return `
// Table: ${tableName}
export const ${tableName} = defineTable({
${fields}
});`;
    }).join('\n\n');

    return `import { defineTable } from "convex/server";
import { v } from "convex/values";

${tablesCode}
`;
  }

  private extractTableNames(databaseSchema: any): string[] {
    if (Array.isArray(databaseSchema?.tables)) {
      return databaseSchema.tables.map((t: any) => t.name).filter(Boolean);
    } else if (Array.isArray(databaseSchema)) {
      return databaseSchema.map((t: any) => t.name).filter(Boolean);
    }
    return ["users", "books"];
  }

  private mapTypeToConvex(type: string, fieldName: string): string {
  const typeMap: { [key: string]: string } = {
    'VARCHAR': 'v.string()',
    'TEXT': 'v.string()', 
    'INTEGER': 'v.number()',
    'INT': 'v.number()',
    'UUID': 'v.string()',
    'TIMESTAMP': 'v.number()', // Datas como timestamps
    'BOOLEAN': 'v.boolean()',
    'ENUM': 'v.string()'
  };
  
  // Mapeamento inteligente baseado no nome do campo
  if (fieldName.includes('email')) return 'v.string()';
  if (fieldName.includes('password')) return 'v.string()';
  if (fieldName === 'id') return 'v.id()';
  if (fieldName.includes('_id')) return 'v.id()'; // Campos com _id são referências
  if (fieldName.includes('date') || fieldName.includes('_at')) return 'v.number()'; // Datas como timestamps
  if (fieldName.includes('is_') || fieldName.includes('has_')) return 'v.boolean()'; // Campos booleanos
  
  return typeMap[type?.toUpperCase()] || 'v.string()';
}
  private async saveSchemaFile(schemaContent: string): Promise<void> {
    const schemaPath = path.join(process.cwd(), 'convex', 'schema.ts');
    
    try {
      fs.writeFileSync(schemaPath, schemaContent, 'utf8');
      console.log("✅ Schema file salvo em:", schemaPath);
    } catch (error) {
      console.error("❌ Erro ao salvar schema:", error);
      throw error;
    }
  }
}