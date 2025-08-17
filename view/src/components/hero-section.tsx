import React from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import { Instagram, Sparkles, TrendingUp, Users } from "lucide-react";

export function HeroSection() {
  return (
    <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-purple-800 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Nova ferramenta disponível
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Transforme seu{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              brechó
            </span>{" "}
            com IA
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            Ferramentas inteligentes que otimizam suas vendas, melhoram sua presença digital 
            e aumentam sua produtividade. Comece com o Gerador de Posts do Instagram.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              asChild
              size="lg"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg"
            >
              <Link to="/instagram-generator">
                <Instagram className="w-6 h-6 mr-2" />
                Começar Gratuitamente
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-purple-300 text-purple-700 hover:bg-purple-50 px-8 py-4 text-lg"
            >
              <Link to="/">
                Ver Todas as Ferramentas
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">10x</div>
              <div className="text-gray-600">Mais rápido que criação manual</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">25%</div>
              <div className="text-gray-600">Aumento no engajamento</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
              <div className="text-gray-600">Posts otimizados para conversão</div>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Instagram className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Posts Persuasivos
            </h3>
            <p className="text-gray-600 text-sm">
              IA especializada em brechó gera conteúdo que converte
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-pink-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Precificação Inteligente
            </h3>
            <p className="text-gray-600 text-sm">
              Preços baseados em heurísticas de mercado real
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Fácil de Usar
            </h3>
            <p className="text-gray-600 text-sm">
              Interface intuitiva para vendedores de todos os níveis
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
