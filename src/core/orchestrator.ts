// src/core/orchestrator.ts
import { GeminiAdapter } from '../adapters/gemini-adapter';
import { RealConvexAdapter } from '../adapters/convex-adapter';
import { ValidationAdapter } from '../adapters/validation-adapter'; // 🧩 Novo import
import { ExecutionResult } from '../types';

export class DevFlowOrchestrator {
  private gemini: GeminiAdapter;
  private convex: RealConvexAdapter;
  

  constructor(geminiApiKey: string, convexDeployUrl: string) {
    this.gemini = new GeminiAdapter(geminiApiKey);
    this.convex = new RealConvexAdapter(convexDeployUrl);
    
  }

  async executeProject(requirements: string): Promise<ExecutionResult> {
    console.log(`\n🚀 EXECUTANDO COM CONVEX REAL: "${requirements}"`);
    
    try {
      const results: any = {};

      // 1. Gemini - Gerar blueprint
      console.log("\n=== FASE 1: BLUEPRINT ===");
      results.blueprint = await this.gemini.generateBlueprint(requirements);
      console.log("✅ Blueprint gerado");

      // 2. Convex REAL - Configurar database
      console.log("\n=== FASE 2: CONVEX REAL ===");
      results.database = await this.convex.setupDatabase(results.blueprint);
      if (!results.database.success) {
        throw new Error(`Falha no Convex: ${results.database.error}`);
      }
      console.log("✅ Convex configurado");

      // 3. IA de Validação (Validator)
      console.log("\n=== FASE 3: VALIDAÇÃO IA ===");
      const validator = new ValidationAdapter();
const validation = await validator.validatePipeline(results.blueprint);
if (!validation.success) throw new Error(validation.error);
      console.log("✅ Validação IA concluída");

      console.log("\n🎉 FLUXO CONCLUÍDO - CONVEX REAL FUNCIONANDO!");
      
      return {
        success: true,
        ...results
      };

    } catch (error) {
      console.error("\n💥 ERRO:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Erro no fluxo"
      };
    }
  }
}
