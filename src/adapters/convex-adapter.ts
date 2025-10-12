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
      console.log("🔍 Estrutura do blueprint recebido:");
      console.log("databaseSchema:", blueprint.databaseSchema);
      
      const convexSchema = this.generateConvexSchema(blueprint.databaseSchema);
      console.log("📄 Schema Convex gerado");
      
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
        const fieldType = this.mapTypeToConvex(col.type, col.name, tableName);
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

  // ✅ Corrigido: adiciona o nome da tabela ao v.id()
  private mapTypeToConvex(type: string, fieldName: string, tableName: string): string {
    const typeMap: { [key: string]: string } = {
      'VARCHAR': 'v.string()',
      'TEXT': 'v.string()', 
      'INTEGER': 'v.number()',
      'INT': 'v.number()',
      'UUID': 'v.string()',
      'TIMESTAMP': 'v.number()',
      'BOOLEAN': 'v.boolean()',
      'ENUM': 'v.string()'
    };

    // Mapeamento inteligente com correção para Convex moderno
    if (fieldName === 'id') return `v.id("${tableName}")`; // chave primária
    if (fieldName.endsWith('_id')) {
      const ref = fieldName.replace('_id', '');
      return `v.id("${ref}s")`; // referência (ex: user_id → v.id("users"))
    }

    if (fieldName.includes('email')) return 'v.string()';
    if (fieldName.includes('password')) return 'v.string()';
    if (fieldName.includes('date') || fieldName.includes('_at')) return 'v.number()';
    if (fieldName.startsWith('is_') || fieldName.startsWith('has_')) return 'v.boolean()';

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
