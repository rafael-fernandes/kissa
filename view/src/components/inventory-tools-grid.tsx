import React from "react";
import { Link } from "@tanstack/react-router";
import { scrollToTop } from "../lib/utils";
import {
  Database,
  BarChart3,
  TrendingUp,
  Cloud
} from "lucide-react";

const tools = [
  {
    id: "inventory-manager",
    title: "Gestor de Inventário",
    description: "Upload de imagens, análise automática com IA e geração automática de posts para Instagram. Post é criado automaticamente durante o processo.",
    icon: <Database className="w-8 h-8" />,
    href: "/inventory-manager",
    available: true,
    status: "available",
    bgColor: "bg-blue-50 hover:bg-blue-100",
  },
  {
    id: "data-sync",
    title: "Sincronização de Dados",
    description: "Sincronização automática entre dispositivos e backup em nuvem para seus dados.",
    icon: <Cloud className="w-8 h-8" />,
    href: "#",
    available: false,
    status: "coming-soon",
    bgColor: "bg-gray-50",
  },
  {
    id: "reports-analytics",
    title: "Relatórios e Analytics",
    description: "Insights detalhados sobre vendas, tendências e performance do seu brechó.",
    icon: <BarChart3 className="w-8 h-8" />,
    href: "#",
    available: false,
    status: "coming-soon",
    bgColor: "bg-gray-50",
  },
  {
    id: "trend-analysis",
    title: "Análise de Tendências",
    description: "Identifique tendências emergentes e oportunidades de mercado para seu negócio.",
    icon: <TrendingUp className="w-8 h-8" />,
    href: "#",
    available: false,
    status: "coming-soon",
    bgColor: "bg-gray-50",
  },
];

export function InventoryToolsGrid() {
  return (
    <div className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ferramentas Disponíveis
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Descubra todas as funcionalidades que a Kissa oferece para transformar seu brechó
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((tool) => (
            <div
              key={tool.id}
              className={`relative group rounded-xl p-6 border-2 transition-all duration-300 ${tool.status === "available"
                ? `${tool.bgColor} border-transparent hover:shadow-lg hover:-translate-y-1 cursor-pointer`
                : "bg-white border-gray-200 cursor-not-allowed"
                }`}
            >
              {tool.available ? (
                <Link to={tool.href} onClick={scrollToTop}>
                  <div className="text-center">
                    <div className="flex justify-center mb-4">
                      <div className="text-blue-600">{tool.icon}</div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {tool.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="text-gray-400">{tool.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {tool.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {tool.description}
                  </p>
                  <div className="mt-4">
                    <span className="inline-block bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                      Em breve
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
