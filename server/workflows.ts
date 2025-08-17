/**
 * This is where you define your workflows.
 *
 * Workflows are a way to encode complex flows of steps
 * reusing your tools and with built-in observability
 * on the Deco project dashboard. They can also do much more!
 *
 * When exported, they will be available on the MCP server
 * via built-in tools for starting, resuming and cancelling
 * them.
 *
 * @see https://docs.deco.page/en/guides/building-workflows/
 */
import {
  createStepFromTool,
  createWorkflow,
} from "@deco/workers-runtime/mastra";
import { z } from "zod";
import { Env } from "./main";
import { createDeepTaggingTool, createGenerateInstagramPostTool } from "./tools";

/**
 * Workflow: Gestão Completa de Inventário para Brechó
 * 
 * Este workflow orquestra todo o processo de adicionar uma nova peça ao inventário:
 * 1. Análise da imagem (Deep Tagging)
 * 2. Atualização do catálogo no Google Sheets
 * 3. Geração do post para Instagram
 * 4. Salvamento do post na planilha
 */
const createInventoryManagementWorkflow = (env: Env) => {
  // Step 1: Análise da imagem com Deep Tagging
  const deepTaggingStep = createStepFromTool(createDeepTaggingTool(env));

  // Step 2: Atualização do Google Sheets (será implementado)
  const updateSpreadsheetStep = createStepFromTool(createDeepTaggingTool(env)); // Placeholder por enquanto

  // Step 3: Geração do post do Instagram
  const generatePostStep = createStepFromTool(createGenerateInstagramPostTool(env));

  // Step 4: Salvamento do post na planilha (será implementado)
  const savePostStep = createStepFromTool(createDeepTaggingTool(env)); // Placeholder por enquanto

  return createWorkflow({
    id: "INVENTORY_MANAGEMENT",
    inputSchema: z.object({
      imageUrl: z.string().url().describe("URL da imagem da peça"),
      optionalInfo: z.string().optional().describe("Informações adicionais sobre a peça"),
      spreadsheetId: z.string().describe("ID da planilha do Google Sheets"),
      sheetName: z.string().default("Inventário").describe("Nome da aba da planilha"),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      deepTaggingResult: z.object({
        tags: z.array(z.string()),
        colors: z.array(z.object({
          name: z.string(),
          confidence: z.number(),
          hex_code: z.string(),
        })),
        items: z.array(z.object({
          name: z.string(),
          category: z.string(),
          confidence: z.number(),
        })),
        labels: z.array(z.object({
          name: z.string(),
          classification: z.string(),
          confidence: z.number(),
          secondary_classification: z.string().nullable(),
        })),
      }),
      generatedPost: z.object({
        itemName: z.string(),
        description: z.string(),
        price: z.string(),
        colorPalette: z.string(),
      }),
      spreadsheetUpdated: z.boolean(),
      postSaved: z.boolean(),
      message: z.string(),
    }),
  })
    .then(deepTaggingStep)
    .then(updateSpreadsheetStep)
    .then(generatePostStep)
    .then(savePostStep)
    .commit();
};

export const workflows = [createInventoryManagementWorkflow];
