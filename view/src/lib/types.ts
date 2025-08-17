// Tipos temporários para as tools até conseguirmos gerar os tipos corretamente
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

export interface Todo {
  id: number;
  title: string | null;
  completed: boolean;
}

export interface ListTodosOutput {
  todos: Todo[];
}

export interface GenerateTodoWithAIOutput {
  todo: Todo;
}

export interface ToggleTodoInput {
  id: number;
}

export interface ToggleTodoOutput {
  todo: Todo;
}

export interface DeleteTodoInput {
  id: number;
}

export interface DeleteTodoOutput {
  success: boolean;
  deletedId: number;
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