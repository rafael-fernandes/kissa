import React from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import {
  Database,
  BarChart3,
  TrendingUp,
  Users,
  FileSpreadsheet,
  Smartphone,
  Zap
} from "lucide-react";

export function InventoryHeroSection() {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          {/* Hero Content */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Gestão Inteligente de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Inventário
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transforme seu brechó com IA. Analise peças, organize seu catálogo e gere posts
              automaticamente para o Instagram. Tudo em uma plataforma integrada.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/inventory-manager">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
                <Database className="w-5 h-5 mr-2" />
                Começar Gestão
              </Button>
            </Link>
            <Link to="/instagram-generator">
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg">
                <Smartphone className="w-5 h-5 mr-2" />
                Gerador de Posts
              </Button>
            </Link>
          </div>

          {/* Key Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Database className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Catálogo Digital</h3>
              <p className="text-gray-600">Organize todas as peças</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">IA Inteligente</h3>
              <p className="text-gray-600">Análise automática de imagens</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <FileSpreadsheet className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Salvamento Automático</h3>
              <p className="text-gray-600">Dados sempre seguros</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <BarChart3 className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Relatórios</h3>
              <p className="text-gray-600">Insights e métricas</p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Database className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Inventário Organizado
              </h3>
              <p className="text-gray-600">
                Mantenha seu catálogo sempre atualizado com análise automática de imagens e
                organização inteligente por categorias, cores e tags.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Smartphone className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Posts Automáticos
              </h3>
              <p className="text-gray-600">
                Gere posts persuasivos para Instagram automaticamente, com descrições
                otimizadas e precificação inteligente baseada em análise de mercado.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Insights Valiosos
              </h3>
              <p className="text-gray-600">
                Acompanhe tendências, analise performance de vendas e tome decisões
                baseadas em dados reais do seu inventário.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
