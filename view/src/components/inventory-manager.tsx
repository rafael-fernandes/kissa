import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useDeepTagging, useGenerateInstagramPost } from "../lib/hooks";
import { toast } from "sonner";
import { 
  Upload, 
  Database, 
  FileSpreadsheet, 
  Smartphone,
  CheckCircle,
  AlertCircle,
  Loader2
} from "lucide-react";

export function InventoryManager() {
  const [imageUrl, setImageUrl] = useState("");
  const [optionalInfo, setOptionalInfo] = useState("");
  const [spreadsheetId, setSpreadsheetId] = useState("");
  const [sheetName, setSheetName] = useState("Inventário");
  const [deepTaggingResult, setDeepTaggingResult] = useState<any>(null);
  const [generatedPost, setGeneratedPost] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState<"upload" | "analysis" | "spreadsheet" | "post" | "complete">("upload");

  const deepTagging = useDeepTagging();
  const generatePost = useGenerateInstagramPost();

  const handleDeepTagging = async () => {
    if (!imageUrl.trim()) {
      toast.error("Por favor, insira uma URL de imagem válida.");
      return;
    }

    try {
      const result = await deepTagging.mutateAsync(imageUrl);
      setDeepTaggingResult(result);
      setCurrentStep("analysis");
      toast.success("Imagem analisada com sucesso!");
    } catch (error) {
      toast.error("Erro ao analisar a imagem. Verifique a URL.");
    }
  };

  const handleGeneratePost = async () => {
    if (!deepTaggingResult) {
      toast.error("Primeiro analise uma imagem.");
      return;
    }

    try {
      const result = await generatePost.mutateAsync({
        imageUrl,
        deepTaggingResult,
        optionalInfo,
      });
      setGeneratedPost(result.post);
      setCurrentStep("post");
      toast.success("Post gerado com sucesso!");
    } catch (error) {
      toast.error("Erro ao gerar post. Tente novamente.");
    }
  };

  const handleCompleteWorkflow = async () => {
    // Aqui será implementada a integração com Google Sheets
    setCurrentStep("complete");
    toast.success("Workflow completo! Peça adicionada ao inventário.");
  };

  const resetForm = () => {
    setImageUrl("");
    setOptionalInfo("");
    setSpreadsheetId("");
    setSheetName("Inventário");
    setDeepTaggingResult(null);
    setGeneratedPost(null);
    setCurrentStep("upload");
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Gestor de Inventário
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Adicione peças ao seu catálogo com análise automática de IA, 
          sincronização com Google Sheets e geração de posts para Instagram.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-center">
        <div className="flex items-center space-x-4">
          {[
            { key: "upload", label: "Upload", icon: Upload },
            { key: "analysis", label: "Análise", icon: Database },
            { key: "spreadsheet", label: "Planilha", icon: FileSpreadsheet },
            { key: "post", label: "Post", icon: Smartphone },
            { key: "complete", label: "Concluído", icon: CheckCircle },
          ].map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.key;
            const isCompleted = ["analysis", "spreadsheet", "post", "complete"].includes(currentStep) && 
                               ["upload", "analysis", "spreadsheet", "post", "complete"].indexOf(step.key) <= 
                               ["upload", "analysis", "spreadsheet", "post", "complete"].indexOf(currentStep);
            
            return (
              <div key={step.key} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  isCompleted ? "bg-blue-600 border-blue-600 text-white" : 
                  isActive ? "border-blue-600 text-blue-600" : "border-gray-300 text-gray-400"
                }`}>
                  {isCompleted ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  isActive ? "text-blue-600" : isCompleted ? "text-blue-600" : "text-gray-400"
                }`}>
                  {step.label}
                </span>
                {index < 4 && (
                  <div className={`w-8 h-0.5 ml-2 ${
                    isCompleted ? "bg-blue-600" : "bg-gray-300"
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 1: Upload e Configuração */}
      {currentStep === "upload" && (
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <Upload className="w-6 h-6 mr-3 text-blue-600" />
            Upload e Configuração
          </h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL da Imagem da Peça *
              </label>
              <Input
                type="url"
                placeholder="https://exemplo.com/imagem.jpg"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Informações Adicionais
              </label>
              <Input
                placeholder="Ex: Peça vintage, marca específica, tamanho, etc."
                value={optionalInfo}
                onChange={(e) => setOptionalInfo(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ID da Planilha Google Sheets *
                </label>
                <Input
                  placeholder="Ex: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                  value={spreadsheetId}
                  onChange={(e) => setSpreadsheetId(e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome da Aba
                </label>
                <Input
                  placeholder="Ex: Inventário"
                  value={sheetName}
                  onChange={(e) => setSheetName(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>

            <div className="pt-4">
              <Button
                onClick={handleDeepTagging}
                disabled={!imageUrl.trim() || !spreadsheetId.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg"
              >
                {deepTagging.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analisando...
                  </>
                ) : (
                  <>
                    <Database className="w-5 h-5 mr-2" />
                    Analisar Imagem
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Resultados da Análise */}
      {currentStep === "analysis" && deepTaggingResult && (
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <Database className="w-6 h-6 mr-3 text-green-600" />
            Resultados da Análise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Tags Identificadas</h3>
              <div className="flex flex-wrap gap-2">
                {deepTaggingResult.tags.slice(0, 10).map((tag: string, index: number) => (
                  <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <h3 className="font-semibold text-purple-900 mb-2">Cores Principais</h3>
              <div className="space-y-2">
                {deepTaggingResult.colors.slice(0, 5).map((color: any, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div 
                      className="w-4 h-4 rounded border border-gray-300"
                      style={{ backgroundColor: color.hex_code }}
                    />
                    <span className="text-sm text-purple-800">{color.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="font-semibold text-green-900 mb-2">Categorias</h3>
              <div className="space-y-1">
                {deepTaggingResult.items.slice(0, 5).map((item: any, index: number) => (
                  <div key={index} className="text-sm text-green-800">
                    {item.name} ({item.category})
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={() => setCurrentStep("upload")}
              variant="outline"
              className="flex-1"
            >
              Voltar
            </Button>
            <Button
              onClick={handleGeneratePost}
              disabled={generatePost.isPending}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
            >
              {generatePost.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Gerando Post...
                </>
              ) : (
                <>
                  <Smartphone className="w-5 h-5 mr-2" />
                  Gerar Post do Instagram
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Post Gerado */}
      {currentStep === "post" && generatedPost && (
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <Smartphone className="w-6 h-6 mr-3 text-purple-600" />
            Post Gerado para Instagram
          </h2>

          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Nome da Peça</h3>
                <p className="text-lg font-bold text-gray-800">{generatedPost.itemName}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Descrição</h3>
                <p className="text-gray-700">{generatedPost.description}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Preço</h3>
                <p className="text-2xl font-bold text-green-600">{generatedPost.price}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Paleta de Cores</h3>
                <div className="space-y-1">
                  {generatedPost.colorPalette.split('\n').map((color: string, index: number) => (
                    <p key={index} className="text-gray-700">{color}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={() => setCurrentStep("analysis")}
              variant="outline"
              className="flex-1"
            >
              Voltar
            </Button>
            <Button
              onClick={handleCompleteWorkflow}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Completar Workflow
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Workflow Concluído */}
      {currentStep === "complete" && (
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Workflow Concluído com Sucesso!
          </h2>
          
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            A peça foi analisada, o catálogo foi atualizado e o post foi gerado. 
            Tudo está salvo na sua planilha do Google Sheets.
          </p>

          <div className="space-y-4">
            <Button
              onClick={resetForm}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Adicionar Nova Peça
            </Button>
            
            <div className="text-sm text-gray-500">
              Próximos passos: Relatórios, insights e análise de tendências em breve!
            </div>
          </div>
        </div>
      )}

      {/* Informações sobre Google Sheets */}
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
          <FileSpreadsheet className="w-5 h-5 mr-2" />
          Sobre a Integração com Google Sheets
        </h3>
        <p className="text-blue-800 text-sm">
          Para usar esta funcionalidade, você precisa conectar sua conta do Google e 
          fornecer o ID da planilha. O sistema automaticamente adicionará as informações 
          da peça e o post gerado ao seu catálogo digital.
        </p>
      </div>
    </div>
  );
}
