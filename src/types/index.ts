// src/types/index.ts

export interface ProjectRequirements {
  description: string;
  stack?: string[];
  features: string[];
}

export interface ProjectBlueprint {
  databaseSchema: string;
  apis: string[];
  frontendStructure: string;
  authConfig: string;
}

export interface ExecutionResult {
  success: boolean;
  blueprint?: ProjectBlueprint;
  database?: any;
  auth?: any;
  error?: string;
}