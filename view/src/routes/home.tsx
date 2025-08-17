import React, { useState } from "react";
import { createRoute, Link, type RootRoute } from "@tanstack/react-router";
import {
  CheckCircle,
  Circle,
  Loader,
  LogIn,
  Sparkles,
  Trash2,
  User,
  Image,
  Tag,
} from "lucide-react";
import {
  useDeleteTodo,
  useGenerateTodoWithAI,
  useListTodos,
  useOptionalUser,
  useToggleTodo,
  useDeepTagging,
} from "@/lib/hooks";
import LoggedProvider from "@/components/logged-provider";
import { Button } from "@/components/ui/button";

function ImageAnalysis() {
  const [imageUrl, setImageUrl] = useState("");
  const deepTagging = useDeepTagging();

  const handleAnalyzeImage = () => {
    if (imageUrl.trim()) {
      deepTagging.mutate(imageUrl.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAnalyzeImage();
    }
  };

  // Type assertion para os dados retornados pela tool
  const analysisData = deepTagging.data as {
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
  } | undefined;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium text-white">Análise de Imagem</h2>

      <div className="space-y-3">
        <div className="flex gap-2">
          <input
            type="url"
            placeholder="Cole a URL da imagem aqui..."
            value={imageUrl}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setImageUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 h-10 rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Button
            onClick={handleAnalyzeImage}
            disabled={!imageUrl.trim() || deepTagging.isPending}
            className="bg-blue-600 hover:bg-blue-500 text-white border-blue-500"
          >
            {deepTagging.isPending ? (
              <>
                <Loader className="w-4 h-4 animate-spin mr-2" />
                Analisando...
              </>
            ) : (
              <>
                <Image className="w-4 h-4 mr-2" />
                Analisar
              </>
            )}
          </Button>
        </div>

        {analysisData && (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-medium text-white">Análise da Imagem</h3>
            </div>

            {/* Tags Principais */}
            {analysisData.tags && analysisData.tags.length > 0 && (
              <div className="mb-4">
                <h4 className="text-xs font-medium text-slate-300 mb-2">Tags Identificadas</h4>
                <div className="flex flex-wrap gap-2">
                  {analysisData.tags.slice(0, 10).map((tag: string, index: number) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-600 text-white text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {analysisData.tags.length > 10 && (
                    <span className="px-2 py-1 bg-slate-600 text-slate-300 text-xs rounded-full">
                      +{analysisData.tags.length - 10} mais
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Cores */}
            {analysisData.colors && analysisData.colors.length > 0 && (
              <div className="mb-4">
                <h4 className="text-xs font-medium text-slate-300 mb-2">Cores Detectadas</h4>
                <div className="flex flex-wrap gap-2">
                  {analysisData.colors.slice(0, 5).map((color: any, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded-full border border-slate-600"
                        style={{ backgroundColor: `#${color.hex_code}` }}
                      />
                      <span className="text-xs text-slate-300">
                        {color.name} ({(color.confidence * 100).toFixed(1)}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Itens */}
            {analysisData.items && analysisData.items.length > 0 && (
              <div className="mb-4">
                <h4 className="text-xs font-medium text-slate-300 mb-2">Itens Detectados</h4>
                <div className="flex flex-wrap gap-2">
                  {analysisData.items.map((item: any, index: number) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-600 text-white text-xs rounded-full"
                    >
                      {item.name} ({(item.confidence * 100).toFixed(1)}%)
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Labels */}
            {analysisData.labels && analysisData.labels.length > 0 && (
              <div className="mb-4">
                <h4 className="text-xs font-medium text-slate-300 mb-2">Classificações</h4>
                <div className="grid grid-cols-2 gap-2">
                  {analysisData.labels.slice(0, 8).map((label, index) => (
                    <div key={index} className="text-xs">
                      <span className="text-blue-400 font-medium">{label.name}</span>
                      <span className="text-slate-400 ml-1">({(label.confidence * 100).toFixed(1)}%)</span>
                      <div className="text-slate-500 text-xs">{label.classification}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(!analysisData.tags || analysisData.tags.length === 0) &&
              (!analysisData.colors || analysisData.colors.length === 0) &&
              (!analysisData.items || analysisData.items.length === 0) &&
              (!analysisData.labels || analysisData.labels.length === 0) && (
                <p className="text-sm text-slate-400">Nenhuma informação foi identificada nesta imagem.</p>
              )}
          </div>
        )}

        {deepTagging.error && (
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
            <p className="text-sm text-red-400">
              Erro ao analisar a imagem: {deepTagging.error.message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function LoggedInContent() {
  const generateTodo = useGenerateTodoWithAI();

  const handleGenerateTodo = () => {
    generateTodo.mutate();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-medium text-slate-400">
        This content only shows up for authenticated users
      </h2>
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 text-center">
        <h3 className="text-sm font-medium text-white mb-2">
          Authenticated Content
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          This content is only visible when logged in.
        </p>

        {/* Generate TODO Button - Eye-catching */}
        <div className="mb-4">
          <Button
            onClick={handleGenerateTodo}
            disabled={generateTodo.isPending}
            size="sm"
            className="bg-blue-600 text-white hover:bg-blue-500 border-blue-500 shadow-lg hover:shadow-xl transition-all duration-200 font-medium"
          >
            {generateTodo.isPending
              ? (
                <>
                  <Loader className="w-3 h-3 animate-spin mr-2" />
                  Generating...
                </>
              )
              : (
                <>
                  <Sparkles className="w-3 h-3 mr-2" />
                  Generate TODO
                </>
              )}
          </Button>
        </div>
      </div>
    </div>
  );
}

function PublicFallback() {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-medium text-slate-400">
        The content below is only visible for authenticated users
      </h2>
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 text-center">
        <h3 className="text-sm font-medium text-white mb-2">Login Required</h3>
        <p className="text-xs text-slate-400 mb-3">
          Sign in to access authenticated features.
        </p>
        <Button
          asChild
          size="sm"
          className="bg-slate-700 text-slate-200 hover:bg-slate-600 hover:text-white border-slate-600"
        >
          <a href="/oauth/start" className="inline-flex items-center gap-2">
            <LogIn className="w-3 h-3" />
            Login
          </a>
        </Button>
      </div>
    </div>
  );
}

function HomePage() {
  const user = useOptionalUser();

  return (
    <div className="bg-slate-900 min-h-screen flex items-center justify-center p-6">
      <div className="max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Deco"
              className="w-8 h-8 object-contain"
            />
            <div>
              <h1 className="text-xl font-semibold text-white">
                Análise de Imagem com IA
              </h1>
              <p className="text-sm text-slate-400">
                Identifique tags e conteúdo em imagens usando Deep Tagging
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user.data && (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="bg-transparent border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                <Link to="/profile" className="inline-flex items-center gap-2">
                  <User className="w-3 h-3" />
                  Profile
                </Link>
              </Button>
            )}

            {!user.data && (
              <Button
                asChild
                size="sm"
                className="bg-slate-700 text-slate-200 hover:bg-slate-600 hover:text-white border-slate-600"
              >
                <a
                  href="/oauth/start"
                  className="inline-flex items-center gap-2"
                >
                  <LogIn className="w-3 h-3" />
                  Login
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 min-h-[400px]">
          {/* Left Column - Public Content */}
          <div>
            <ImageAnalysis />
          </div>

          {/* Right Column - Auth Content */}
          <div>
            {user.data
              ? (
                <LoggedProvider>
                  <LoggedInContent />
                </LoggedProvider>
              )
              : <PublicFallback />}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-slate-700">
          <p className="text-xs text-slate-500 text-center">
            Aplicação de análise de imagem usando Deep Tagging API e MCP Server
          </p>
        </div>
      </div>
    </div>
  );
}

export default (parentRoute: RootRoute) =>
  createRoute({
    path: "/",
    component: HomePage,
    getParentRoute: () => parentRoute,
  });
