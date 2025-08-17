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
import {
  createDeepTaggingTool,
  createGenerateInstagramPostTool
} from "./tools";

/**
 * Workflow: Análise e Geração de Posts para Brechó
 * 
 * Este workflow orquestra o processo de análise de imagens e geração de posts:
 * 1. Análise da imagem (Deep Tagging)
 * 2. Geração do post para Instagram
 */
const createInventoryAnalysisWorkflow = (env: Env) => {
  // Step 1: Análise da imagem com Deep Tagging
  const deepTaggingStep = createStepFromTool(createDeepTaggingTool(env));

  // Step 2: Geração do post do Instagram
  const generatePostStep = createStepFromTool(createGenerateInstagramPostTool(env));

  return createWorkflow({
    id: "INVENTORY_ANALYSIS",
    inputSchema: z.object({
      imageUrl: z.string().url().describe("URL da imagem da peça"),
      optionalInfo: z.string().optional().describe("Informações adicionais sobre a peça"),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      deepTaggingResult: z.object({
        tags: z.array(z.string()),
        colors: z.array(z.object({ name: z.string(), confidence: z.number(), hex_code: z.string() })),
        items: z.array(z.object({ name: z.string(), category: z.string(), confidence: z.number() })),
        labels: z.array(z.object({ name: z.string(), classification: z.string(), confidence: z.number(), secondary_classification: z.string().nullable() })),
      }),
      generatedPost: z.object({
        itemName: z.string(),
        description: z.string(),
        price: z.string(),
        colorPalette: z.string(),
      }),
      message: z.string(),
    }),
  })
    .then(deepTaggingStep)
    .then(generatePostStep)
    .commit();
};

export const workflows = [createInventoryAnalysisWorkflow];
