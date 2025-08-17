import React from "react";
import { Link } from "@tanstack/react-router";
import { 
  Database, 
  Smartphone, 
  BarChart3, 
  FileSpreadsheet, 
  MessageSquare, 
  Settings,
  Zap,
  TrendingUp
} from "lucide-react";

interface InventoryTool {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: "available" | "coming-soon" | "locked";
  href?: string;
  color: string;
  bgColor: string;
}

const inventoryTools: InventoryTool[] = [
  {
    id: "inventory-manager",
    title: "Gestor de Inventário",
    description: "Adicione peças ao catálogo com análise automática de IA. Integração completa com Google Sheets.",
    icon: <Database className="w-8 h-8" />,
    status: "available",
    href: "/inventory-manager",
    color: "text-blue-600",
    bgColor: "bg-blue-50 hover:bg-blue-100",
  },
  {
    id: "instagram-generator",
    title: "Gerador de Posts",
    description: "Crie posts persuasivos para Instagram com IA. Análise de imagens e precificação inteligente.",
    icon: <Smartphone className="w-8 h-8" />,
    status: "available",
    href: "/instagram-generator",
    color: "text-purple-600",
    bgColor: "bg-purple-50 hover:bg-purple-100",
  },
  {
    id: "reports-analytics",
    title: "Relatórios e Analytics",
    description: "Visualize métricas de vendas, tendências de cores e performance do inventário.",
    icon: <BarChart3 className="w-8 h-8" />,
    status: "coming-soon",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    id: "google-sheets-sync",
    title: "Sincronização Google Sheets",
    description: "Mantenha seu catálogo sempre atualizado com sincronização automática.",
    icon: <FileSpreadsheet className="w-8 h-8" />,
    status: "coming-soon",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    id: "ai-chat-assistant",
    title: "Assistente IA",
    description: "Consulte seu inventário em linguagem natural. Encontre peças e insights rapidamente.",
    icon: <MessageSquare className="w-8 h-8" />,
    status: "coming-soon",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
  },
  {
    id: "batch-processing",
    title: "Processamento em Lote",
    description: "Adicione múltiplas peças de uma vez. Upload em massa com análise automática.",
    icon: <Zap className="w-8 h-8" />,
    status: "coming-soon",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
  },
  {
    id: "market-insights",
    title: "Insights de Mercado",
    description: "Análise de tendências, preços de mercado e oportunidades de negócio.",
    icon: <TrendingUp className="w-8 h-8" />,
    status: "locked",
    color: "text-gray-600",
    bgColor: "bg-gray-50",
  },
  {
    id: "advanced-settings",
    title: "Configurações Avançadas",
    description: "Personalize categorias, tags e configurações do sistema para seu brechó.",
    icon: <Settings className="w-8 h-8" />,
    status: "locked",
    color: "text-gray-600",
    bgColor: "bg-gray-50",
  },
];

export function InventoryToolsGrid() {
  return (
    <div className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ferramentas de Gestão
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tudo que você precisa para transformar seu brechó em um negócio digital 
            organizado e lucrativo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {inventoryTools.map((tool) => (
            <div
              key={tool.id}
              className={`relative group rounded-xl p-6 border-2 transition-all duration-300 ${
                tool.status === "available"
                  ? `${tool.bgColor} border-transparent hover:shadow-lg hover:-translate-y-1 cursor-pointer`
                  : "bg-white border-gray-200 cursor-not-allowed"
              }`}
            >
              {/* Status Badge */}
              <div className="absolute top-4 right-4">
                {tool.status === "available" && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Disponível
                  </span>
                )}
                {tool.status === "coming-soon" && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    Em Breve
                  </span>
                )}
                {tool.status === "locked" && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    Bloqueado
                  </span>
                )}
              </div>

              {/* Tool Icon */}
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                tool.status === "available" ? "bg-white" : "bg-gray-100"
              }`}>
                <div className={tool.color}>{tool.icon}</div>
              </div>

              {/* Tool Content */}
              <h3 className={`text-xl font-semibold mb-2 ${
                tool.status === "available" ? "text-gray-900" : "text-gray-500"
              }`}>
                {tool.title}
              </h3>
              <p className={`text-sm leading-relaxed ${
                tool.status === "available" ? "text-gray-600" : "text-gray-400"
              }`}>
                {tool.description}
              </p>

              {/* Action Button */}
              {tool.status === "available" && tool.href && (
                <div className="mt-6">
                  <Link to={tool.href}>
                    <button className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                      tool.color.replace("text-", "bg-").replace("-600", "-600") + " text-white hover:opacity-90"
                    }`}>
                      Acessar Ferramenta
                    </button>
                  </Link>
                </div>
              )}

              {tool.status === "coming-soon" && (
                <div className="mt-6">
                  <button className="w-full py-2 px-4 rounded-lg font-medium bg-gray-200 text-gray-500 cursor-not-allowed">
                    Em Desenvolvimento
                  </button>
                </div>
              )}

              {tool.status === "locked" && (
                <div className="mt-6">
                  <button className="w-full py-2 px-4 rounded-lg font-medium bg-gray-200 text-gray-500 cursor-not-allowed">
                    Em Breve
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Pronto para transformar seu brechó?
            </h3>
            <p className="text-gray-600 mb-6">
              Comece agora mesmo com o Gestor de Inventário e veja como a IA pode 
              revolucionar sua gestão de peças.
            </p>
            <Link to="/inventory-manager">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium text-lg transition-colors">
                Começar Agora
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
