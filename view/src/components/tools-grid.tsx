import React from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import {
  Instagram,
  Calculator,
  BarChart3,
  Calendar,
  Users,
  Settings,
  Lock,
  Sparkles,
} from "lucide-react";

interface Tool {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: "available" | "coming-soon" | "locked";
  href?: string;
  color: string;
  bgColor: string;
}

const tools: Tool[] = [
  {
    id: "instagram-generator",
    title: "Gerador de Posts",
    description: "Crie posts persuasivos para Instagram com IA. Analise imagens e gere conteúdo otimizado para conversão.",
    icon: <Instagram className="w-8 h-8" />,
    status: "available",
    href: "/instagram-generator",
    color: "text-purple-600",
    bgColor: "bg-purple-50 hover:bg-purple-100",
  },
  {
    id: "pricing-calculator",
    title: "Calculadora de Preços",
    description: "Determine preços ideais para suas peças baseado em mercado, estado e diferenciais.",
    icon: <Calculator className="w-8 h-8" />,
    status: "coming-soon",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    id: "analytics",
    title: "Analytics de Vendas",
    description: "Acompanhe performance dos seus posts, engajamento e conversões em tempo real.",
    icon: <BarChart3 className="w-8 h-8" />,
    status: "coming-soon",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    id: "scheduling",
    title: "Agendamento",
    description: "Programe posts para horários ideais e mantenha consistência na sua presença digital.",
    icon: <Calendar className="w-8 h-8" />,
    status: "coming-soon",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    id: "team-collaboration",
    title: "Colaboração em Equipe",
    description: "Gerencie múltiplos vendedores e centralize o controle de conteúdo.",
    icon: <Users className="w-8 h-8" />,
    status: "locked",
    color: "text-gray-600",
    bgColor: "bg-gray-50",
  },
  {
    id: "advanced-settings",
    title: "Configurações Avançadas",
    description: "Personalize templates, configure integrações e otimize seu fluxo de trabalho.",
    icon: <Settings className="w-8 h-8" />,
    status: "locked",
    color: "text-gray-600",
    bgColor: "bg-gray-50",
  },
];

export function ToolsGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Ferramentas para o seu Brechó
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Transforme seu brechó com ferramentas inteligentes que otimizam vendas, 
          melhoram presença digital e aumentam sua produtividade.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <div
            key={tool.id}
            className={`relative rounded-xl border border-gray-200 p-6 transition-all duration-200 ${tool.bgColor}`}
          >
            {/* Status Badge */}
            <div className="absolute top-4 right-4">
              {tool.status === "available" && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Disponível
                </span>
              )}
              {tool.status === "coming-soon" && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Em Breve
                </span>
              )}
              {tool.status === "locked" && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                  <Lock className="w-3 h-3 mr-1" />
                  Bloqueado
                </span>
              )}
            </div>

            {/* Icon */}
            <div className={`${tool.color} mb-4`}>
              {tool.icon}
            </div>

            {/* Content */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {tool.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              {tool.description}
            </p>

            {/* Action Button */}
            {tool.status === "available" && tool.href ? (
              <Button
                asChild
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Link to={tool.href}>
                  Acessar Ferramenta
                </Link>
              </Button>
            ) : tool.status === "coming-soon" ? (
              <Button
                disabled
                variant="outline"
                className="w-full border-gray-300 text-gray-500 cursor-not-allowed"
              >
                Em Breve
              </Button>
            ) : (
              <Button
                disabled
                variant="outline"
                className="w-full border-gray-300 text-gray-500 cursor-not-allowed"
              >
                Disponível em Versões Futuras
              </Button>
            )}
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-16 text-center">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Comece a transformar seu brechó hoje
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            O Gerador de Posts do Instagram está disponível e pronto para uso. 
            Teste gratuitamente e veja como a IA pode revolucionar suas vendas.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
          >
            <Link to="/instagram-generator">
              <Instagram className="w-5 h-5 mr-2" />
              Experimentar Agora
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
