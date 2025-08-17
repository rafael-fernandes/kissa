import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useDeepTagging, useGenerateInstagramPost } from "../lib/hooks";
import { toast } from "sonner";

export function InstagramPostGenerator() {
  const [imageUrl, setImageUrl] = useState("");
  const [optionalInfo, setOptionalInfo] = useState("");
  const [deepTaggingResult, setDeepTaggingResult] = useState<any>(null);
  const [generatedPost, setGeneratedPost] = useState<any>(null);

  const deepTagging = useDeepTagging();
  const generatePost = useGenerateInstagramPost();

  const handleDeepTagging = async () => {
    if (!imageUrl.trim()) {
      toast.error("Por favor, insira uma URL de imagem válida");
      return;
    }

    try {
      const result = await deepTagging.mutateAsync(imageUrl);
      setDeepTaggingResult(result);
      toast.success("Imagem analisada com sucesso!");
    } catch (error) {
      console.error("Erro no deep tagging:", error);
    }
  };

  const handleGeneratePost = async () => {
    if (!deepTaggingResult) {
      toast.error("Primeiro analise uma imagem com Deep Tagging");
      return;
    }

    try {
      const result = await generatePost.mutateAsync({
        imageUrl,
        deepTaggingResult,
        optionalInfo: optionalInfo.trim() || undefined,
      });
      setGeneratedPost(result);
    } catch (error) {
      console.error("Erro ao gerar post:", error);
    }
  };

  const resetForm = () => {
    setImageUrl("");
    setOptionalInfo("");
    setDeepTaggingResult(null);
    setGeneratedPost(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Gerador de Posts do Instagram para Brechó
        </h1>
        <p className="text-gray-600">
          Analise imagens e gere posts persuasivos automaticamente
        </p>
      </div>

      {/* Input da URL da imagem */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          URL da Imagem
        </label>
        <div className="flex gap-2">
          <Input
            type="url"
            placeholder="https://exemplo.com/imagem.jpg"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="flex-1"
          />
          <Button
            onClick={handleDeepTagging}
            disabled={deepTagging.isPending || !imageUrl.trim()}
            className="px-6"
          >
            {deepTagging.isPending ? "Analisando..." : "Analisar Imagem"}
          </Button>
        </div>
      </div>

      {/* Informações opcionais */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Informações Adicionais (opcional)
        </label>
        <Input
          placeholder="Marca, tamanho, medidas, defeitos, tecido, época..."
          value={optionalInfo}
          onChange={(e) => setOptionalInfo(e.target.value)}
        />
      </div>

      {/* Resultado do Deep Tagging */}
      {deepTaggingResult && (
        <div className="bg-gray-50 p-4 rounded-lg space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Resultado da Análise da Imagem
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Tags Identificadas</h4>
              <div className="flex flex-wrap gap-2">
                {deepTaggingResult.tags.slice(0, 10).map((tag: string, index: number) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-2">Cores Predominantes</h4>
              <div className="space-y-1">
                {deepTaggingResult.colors.slice(0, 6).map((color: any, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded-full border border-gray-300"
                      style={{ backgroundColor: color.hex_code }}
                    />
                    <span className="text-sm text-gray-600">
                      {color.name} ({(color.confidence * 100).toFixed(1)}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">Categorias Identificadas</h4>
            <div className="flex flex-wrap gap-2">
              {deepTaggingResult.items.slice(0, 8).map((item: any, index: number) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                >
                  {item.name} ({(item.confidence * 100).toFixed(1)}%)
                </span>
              ))}
            </div>
          </div>

          <Button
            onClick={handleGeneratePost}
            disabled={generatePost.isPending}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {generatePost.isPending ? "Gerando Post..." : "Gerar Post do Instagram"}
          </Button>
        </div>
      )}

      {/* Post gerado */}
      {generatedPost && (
        <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Post do Instagram Gerado
          </h3>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Nome da Peça</h4>
              <p className="text-xl font-bold text-gray-900">
                {generatedPost.post.itemName}
              </p>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-2">Descrição</h4>
              <p className="text-gray-800 leading-relaxed">
                {generatedPost.post.description}
              </p>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-2">Preço Sugerido</h4>
              <p className="text-2xl font-bold text-green-600">
                {generatedPost.post.price}
              </p>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-2">Paleta de Cores</h4>
              <div className="bg-gray-50 p-3 rounded">
                <pre className="text-sm text-gray-800 whitespace-pre-line">
                  {generatedPost.post.colorPalette}
                </pre>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h4 className="font-medium text-gray-700 mb-2">Estatísticas de Uso</h4>
              <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                <div>
                  <span className="font-medium">Tokens de Prompt:</span> {generatedPost.usage.promptTokens}
                </div>
                <div>
                  <span className="font-medium">Tokens de Completão:</span> {generatedPost.usage.completionTokens}
                </div>
                <div>
                  <span className="font-medium">Total de Tokens:</span> {generatedPost.usage.totalTokens}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Button
              onClick={resetForm}
              variant="outline"
              className="flex-1"
            >
              Nova Análise
            </Button>
            <Button
              onClick={() => {
                const postText = `${generatedPost.post.itemName}\n\n${generatedPost.post.description}\n\n${generatedPost.post.price}\n\n${generatedPost.post.colorPalette}`;
                navigator.clipboard.writeText(postText);
                toast.success("Post copiado para a área de transferência!");
              }}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              Copiar Post
            </Button>
          </div>
        </div>
      )}

      {/* Botão de reset quando não há resultados */}
      {!deepTaggingResult && !generatedPost && (
        <div className="text-center">
          <Button
            onClick={resetForm}
            variant="outline"
            disabled={!imageUrl.trim()}
          >
            Limpar Formulário
          </Button>
        </div>
      )}
    </div>
  );
}
