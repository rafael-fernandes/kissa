// Tipos para as ferramentas do brechó
export interface DeepTaggingInput {
  imageUrl: string;
}

export interface DeepTaggingOutput {
  tags: string[];
  colors: Array<{
    name: string;
    confidence: number;
    hex_code: string;
  }>;
  items: Array<{
    name: string;
    category: string;
    confidence: number;
  }>;
  labels: Array<{
    name: string;
    classification: string;
    confidence: number;
    secondary_classification: string | null;
  }>;
  raw: any;
}

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface GetUserOutput {
  user: User;
}

// Tipos para GENERATE_INSTAGRAM_POST
export interface GenerateInstagramPostInput {
  imageUrl: string;
  deepTaggingResult: DeepTaggingOutput;
  optionalInfo?: string;
}

export interface GenerateInstagramPostOutput {
  post: {
    itemName: string;
    description: string;
    price: string;
    colorPalette: string;
  };
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
    transactionId: string;
  };
} 