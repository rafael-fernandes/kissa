// Cliente RPC para as ferramentas do brechó
import { createClient } from "@deco/workers-runtime/client";
import type {
  DeepTaggingInput,
  DeepTaggingOutput,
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

  // User
  GET_USER: async (options?: any): Promise<GetUserOutput> => {
    return baseClient.GET_USER({}, options);
  },

  // Instagram Post Generation
  GENERATE_INSTAGRAM_POST: async (input: GenerateInstagramPostInput): Promise<GenerateInstagramPostOutput> => {
    return baseClient.GENERATE_INSTAGRAM_POST(input);
  },
}; 