// Cliente RPC temporário até conseguirmos gerar os tipos corretamente
import { createClient } from "@deco/workers-runtime/client";
import type {
  DeepTaggingInput,
  DeepTaggingOutput,
  ListTodosOutput,
  GenerateTodoWithAIOutput,
  ToggleTodoInput,
  ToggleTodoOutput,
  DeleteTodoInput,
  DeleteTodoOutput,
  GetUserOutput,
  GenerateInstagramPostInput,
  GenerateInstagramPostOutput,
} from "./types";

// Cliente base do Deco - usando any temporariamente
const baseClient = createClient<any>();

// Cliente tipado com nossas interfaces
export const client = {
  // Deep Tagging
  DEEP_TAGGING: async (input: DeepTaggingInput): Promise<DeepTaggingOutput> => {
    return baseClient.DEEP_TAGGING(input);
  },

  // Todos
  LIST_TODOS: async (): Promise<ListTodosOutput> => {
    return baseClient.LIST_TODOS({});
  },

  GENERATE_TODO_WITH_AI: async (): Promise<GenerateTodoWithAIOutput> => {
    return baseClient.GENERATE_TODO_WITH_AI({});
  },

  TOGGLE_TODO: async (input: ToggleTodoInput, options?: any): Promise<ToggleTodoOutput> => {
    return baseClient.TOGGLE_TODO(input, options);
  },

  DELETE_TODO: async (input: DeleteTodoInput, options?: any): Promise<DeleteTodoOutput> => {
    return baseClient.DELETE_TODO(input, options);
  },

  // User
  GET_USER: async (options?: any): Promise<GetUserOutput> => {
    return baseClient.GET_USER({}, options);
  },

  // Instagram Post Generation
  GENERATE_INSTAGRAM_POST: async (input: GenerateInstagramPostInput): Promise<GenerateInstagramPostOutput> => {
    return baseClient.GENERATE_INSTAGRAM_POST(input);
  },
}; 