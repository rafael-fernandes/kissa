/**
 * This is where you define your tools.
 *
 * Tools are the functions that will be available on your
 * MCP server. They can be called from any other Deco app
 * or from your front-end code via typed RPC. This is the
 * recommended way to build your Web App.
 *
 * @see https://docs.deco.page/en/guides/creating-tools/
 */
import { createPrivateTool, createTool } from "@deco/workers-runtime/mastra";
import { z } from "zod";
import type { Env } from "./main.ts";
import { todosTable } from "./schema.ts";
import { getDb } from "./db.ts";
import { eq } from "drizzle-orm";

/**
 * `createPrivateTool` is a wrapper around `createTool` that
 * will call `env.DECO_CHAT_REQUEST_CONTEXT.ensureAuthenticated`
 * before executing the tool.
 *
 * It automatically returns a 401 error if valid user credentials
 * are not present in the request. You can also call it manually
 * to get the user object.
 */
export const createGetUserTool = (env: Env) =>
  createPrivateTool({
    id: "GET_USER",
    description: "Get the current logged in user",
    inputSchema: z.object({}),
    outputSchema: z.object({
      id: z.string(),
      name: z.string().nullable(),
      avatar: z.string().nullable(),
      email: z.string(),
    }),
    execute: async () => {
      const user = env.DECO_CHAT_REQUEST_CONTEXT.ensureAuthenticated();

      if (!user) {
        throw new Error("User not found");
      }

      return {
        id: user.id,
        name: user.user_metadata.full_name,
        avatar: user.user_metadata.avatar_url,
        email: user.email,
      };
    },
  });

/**
 * This tool is declared as public and can be executed by anyone
 * that has access to your MCP server.
 */
export const createListTodosTool = (env: Env) =>
  createTool({
    id: "LIST_TODOS",
    description: "List all todos",
    inputSchema: z.object({}),
    outputSchema: z.object({
      todos: z.array(
        z.object({
          id: z.number(),
          title: z.string().nullable(),
          completed: z.boolean(),
        }),
      ),
    }),
    execute: async () => {
      const db = await getDb(env);
      const todos = await db.select().from(todosTable);
      return {
        todos: todos.map((todo) => ({
          ...todo,
          completed: todo.completed === 1,
        })),
      };
    },
  });

const TODO_GENERATION_SCHEMA = {
  type: "object",
  properties: {
    title: {
      type: "string",
      description: "The title of the todo",
    },
  },
  required: ["title"],
};

export const createGenerateTodoWithAITool = (env: Env) =>
  createPrivateTool({
    id: "GENERATE_TODO_WITH_AI",
    description: "Generate a todo with AI",
    inputSchema: z.object({}),
    outputSchema: z.object({
      todo: z.object({
        id: z.number(),
        title: z.string().nullable(),
        completed: z.boolean(),
      }),
    }),
    execute: async () => {
      const db = await getDb(env);
      const generatedTodo = await env.DECO_CHAT_WORKSPACE_API
        .AI_GENERATE_OBJECT({
          model: "openai:gpt-4.1-mini",
          messages: [
            {
              role: "user",
              content:
                "Generate a funny TODO title that i can add to my TODO list! Keep it short and sweet, a maximum of 10 words.",
            },
          ],
          temperature: 0.9,
          schema: TODO_GENERATION_SCHEMA,
        });

      const generatedTodoTitle = String(generatedTodo.object?.title);

      if (!generatedTodoTitle) {
        throw new Error("Failed to generate todo");
      }

      const todo = await db.insert(todosTable).values({
        title: generatedTodoTitle,
        completed: 0,
      }).returning({ id: todosTable.id });

      return {
        todo: {
          id: todo[0].id,
          title: generatedTodoTitle,
          completed: false,
        },
      };
    },
  });

export const createToggleTodoTool = (env: Env) =>
  createPrivateTool({
    id: "TOGGLE_TODO",
    description: "Toggle a todo's completion status",
    inputSchema: z.object({
      id: z.number(),
    }),
    outputSchema: z.object({
      todo: z.object({
        id: z.number(),
        title: z.string().nullable(),
        completed: z.boolean(),
      }),
    }),
    execute: async ({ context }) => {
      const db = await getDb(env);

      // First get the current todo
      const currentTodo = await db.select().from(todosTable).where(
        eq(todosTable.id, context.id),
      ).limit(1);

      if (currentTodo.length === 0) {
        throw new Error("Todo not found");
      }

      // Toggle the completed status
      const newCompletedStatus = currentTodo[0].completed === 1 ? 0 : 1;

      const updatedTodo = await db.update(todosTable)
        .set({ completed: newCompletedStatus })
        .where(eq(todosTable.id, context.id))
        .returning();

      return {
        todo: {
          id: updatedTodo[0].id,
          title: updatedTodo[0].title,
          completed: updatedTodo[0].completed === 1,
        },
      };
    },
  });

export const createDeleteTodoTool = (env: Env) =>
  createPrivateTool({
    id: "DELETE_TODO",
    description: "Delete a todo",
    inputSchema: z.object({
      id: z.number(),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      deletedId: z.number(),
    }),
    execute: async ({ context }) => {
      const db = await getDb(env);

      // First check if the todo exists
      const existingTodo = await db.select().from(todosTable).where(
        eq(todosTable.id, context.id),
      ).limit(1);

      if (existingTodo.length === 0) {
        throw new Error("Todo not found");
      }

      // Delete the todo
      await db.delete(todosTable).where(eq(todosTable.id, context.id));

      return {
        success: true,
        deletedId: context.id,
      };
    },
  });

/**
 * Tool: Deep Tagging (Lykdat)
 * Tags an image using Lykdat Deep Tagging API.
 */
export const createDeepTaggingTool = (env: Env) =>
  createTool({
    id: "DEEP_TAGGING",
    description: "Tag an image using Lykdat Deep Tagging API",
    inputSchema: z.object({
      imageUrl: z.string().url(),
    }),
    outputSchema: z.object({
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
      raw: z.any(),
    }),
    execute: async ({ context }) => {
      try {
        const apiKey = "80faafed6c0e744576f6987b9119e322ad9d2679b1498d38ac800dadb43df05e";

        const response = await fetch("https://cloudapi.lykdat.com/v1/detection/tags", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "x-api-key": apiKey,
          },
          body: new URLSearchParams({
            image_url: context.imageUrl,
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Lykdat API error: ${response.statusText} - ${errorText}`);
        }

        const result = await response.json();

        // Extrair dados da resposta da API
        const data = result?.data || {};

        // Criar array de tags combinando labels, items e cores
        const allTags = [
          ...(data.labels?.map((label: any) => label.name) || []),
          ...(data.items?.map((item: any) => item.name) || []),
          ...(data.colors?.map((color: any) => color.name) || []),
        ];

        return {
          tags: allTags,
          colors: data.colors || [],
          items: data.items || [],
          labels: data.labels || [],
          raw: result,
        };
      } catch (error) {
        throw error;
      }
    },
  });

/**
 * Tool: Generate Instagram Post for Thrift Store
 * Generates Instagram posts for thrift store items using AI based on deep tagging results
 */
export const createGenerateInstagramPostTool = (env: Env) =>
  createTool({
    id: "GENERATE_INSTAGRAM_POST",
    description: "Generate Instagram post content for thrift store items using AI based on deep tagging analysis",
    inputSchema: z.object({
      imageUrl: z.string().url(),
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
      optionalInfo: z.string().optional(),
    }),
    outputSchema: z.object({
      post: z.object({
        itemName: z.string(),
        description: z.string(),
        price: z.string(),
        colorPalette: z.string(),
      }),
      usage: z.object({
        promptTokens: z.number(),
        completionTokens: z.number(),
        totalTokens: z.number(),
        transactionId: z.string(),
      }),
    }),
    execute: async ({ context }) => {
      try {
        // Criar o prompt baseado no prompt anexado
        const prompt = `Você é um especialista em criação de posts de Instagram para venda de peças de brechó. 

ANÁLISE DA PEÇA:
- URL da imagem: ${context.imageUrl}
- Tags identificadas: ${context.deepTaggingResult.tags.join(', ')}
- Cores predominantes: ${context.deepTaggingResult.colors.map(c => c.name).join(', ')}
- Categorias: ${context.deepTaggingResult.items.map(i => i.name).join(', ')}
- Informações adicionais: ${context.optionalInfo || 'Nenhuma informação adicional fornecida'}

Sua tarefa é gerar um post no formato exato abaixo (quatro blocos textuais), sem títulos extras, mantendo tom acolhedor de brechó, claro e vendedor.

FORMATO DE SAÍDA (obrigatório, manter exatamente esta estrutura e ordem):
<nome da peça em CAIXA ALTA>

<descrição curta em 2–4 frases, usando as tags de forma natural, incluindo material, modelagem, detalhes e estado. Tom amigável, máximo 2 emojis, sem hashtags, sem "Curta descrição".>

R$ <valor único sugerido>

<lista de 4–6 cores predominantes em português, apenas o nome da cor, uma por linha, ordenadas da mais presente para a menos presente. Sem códigos hexadecimais e sem percentuais.>

PRECIFICAÇÃO (heurística para valor único em R$):
- Base por categoria (ponto médio sugerido):
  - Camiseta/Regata: R$ 60;
  - Camisa/Blusa: R$ 120;
  - Moletom/Tricô: R$ 150;
  - Jaqueta/Casaco: R$ 220;
  - Vestido: R$ 160;
  - Saia/Calça/Alfaiataria: R$ 160;
  - Jeans (calça/jaqueta): R$ 180;
  - Bolsa/Sapato/Acessório: R$ 160.

- Ajustes multiplicativos/adições:
  - Estado: excelente x1.2; muito bom x1.0; bom x0.85; sinais de uso x0.7.
  - Materiais nobres (linho/seda/lã/couro): x1.2–1.4 conforme evidência.
  - Diferencial (vintage autêntico, bordado rico, modelagem rara): +R$ 20–80.
  - Marca (se comprovada): popular x1.0; média x1.15; premium x1.35.
  - Defeitos visíveis: −R$ 15–60.

- Resultado: um único valor (arredondar para múltiplos de R$ 5).

IMPORTANTE:
- Nome da peça: sempre em caixa alta, sem prefixo "NOME DA PEÇA".
- Descrição: texto corrido, sem título "Curta descrição".
- Preço: apenas um valor único em R$, sem explicações, sem faixa.
- Paleta de cores: somente os Nomes das cores, uma por linha, sem hexadecimais e sem percentuais.
- Não inventar marca, tecido ou tamanho sem evidência visual clara ou informação explícita.
- Não incluir hashtags, links, arrobas, telefones ou chamadas para ação.
- Evitar caixa alta fora do título da peça.

Analise a peça e gere o post seguindo exatamente o formato especificado.`;

        // Schema para a resposta estruturada
        const schema = {
          type: "object",
          properties: {
            itemName: {
              type: "string",
              description: "Nome da peça em CAIXA ALTA"
            },
            description: {
              type: "string",
              description: "Descrição curta em 2-4 frases, usando as tags de forma natural, incluindo material, modelagem, detalhes e estado. Tom amigável, máximo 2 emojis, sem hashtags."
            },
            price: {
              type: "string",
              description: "Preço único em R$ (ex: R$ 145)"
            },
            colorPalette: {
              type: "string",
              description: "Lista de 4-6 cores predominantes em português, uma por linha, ordenadas da mais presente para a menos presente"
            }
          },
          required: ["itemName", "description", "price", "colorPalette"]
        };

        // Chamar AI_GENERATE_OBJECT
        const result = await env.DECO_CHAT_WORKSPACE_API.AI_GENERATE_OBJECT({
          messages: [
            {
              role: "system",
              content: "Você é um especialista em criação de posts de Instagram para brechó, focado em descrições persuasivas e precificação realista."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          schema,
          model: "openai:gpt-4o-mini",
          temperature: 0.7,
          maxTokens: 1000
        });

        if (!result.object) {
          throw new Error("AI não retornou dados estruturados");
        }

        return {
          post: {
            itemName: result.object.itemName as string,
            description: result.object.description as string,
            price: result.object.price as string,
            colorPalette: result.object.colorPalette as string,
          },
          usage: {
            promptTokens: result.usage.promptTokens,
            completionTokens: result.usage.completionTokens,
            totalTokens: result.usage.totalTokens,
            transactionId: result.usage.transactionId || "unknown"
          }
        };

      } catch (error) {
        console.error("Erro ao gerar post do Instagram:", error);
        const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
        throw new Error(`Falha ao gerar post: ${errorMessage}`);
      }
    },
  });

export const tools = [
  createGetUserTool,
  createListTodosTool,
  createGenerateTodoWithAITool,
  createToggleTodoTool,
  createDeleteTodoTool,
  createDeepTaggingTool,
  createGenerateInstagramPostTool,
];
