import React from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import { User, LogIn, Menu, X } from "lucide-react";
import { useOptionalUser } from "../lib/hooks";
import { useState } from "react";

export function Navbar() {
  const user = useOptionalUser();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo e Nome da Marca */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Kissa</span>
            </Link>
            <span className="ml-3 text-sm text-gray-500 hidden sm:block">
              Ferramentas para o seu brechó
            </span>
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Início
            </Link>
            <Link
              to="/instagram-generator"
              className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Gerador de Posts
            </Link>
            <span className="text-gray-400 px-3 py-2 text-sm font-medium">
              Mais ferramentas em breve
            </span>
          </div>

          {/* Área de Usuário */}
          <div className="flex items-center space-x-4">
            {user.data ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-700 hidden sm:block">
                  Olá, {user.data.name || user.data.email}
                </span>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  <Link to="/profile">
                    <User className="w-4 h-4 mr-2" />
                    Perfil
                  </Link>
                </Button>
              </div>
            ) : (
              <Button
                asChild
                size="sm"
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <a href="/oauth/start">
                  <LogIn className="w-4 h-4 mr-2" />
                  Entrar
                </a>
              </Button>
            )}

            {/* Botão Mobile Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-purple-600 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
              <Link
                to="/"
                className="text-gray-700 hover:text-purple-600 block px-3 py-2 text-base font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Início
              </Link>
              <Link
                to="/instagram-generator"
                className="text-gray-700 hover:text-purple-600 block px-3 py-2 text-base font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Gerador de Posts
              </Link>
              <span className="text-gray-400 block px-3 py-2 text-base font-medium">
                Mais ferramentas em breve
              </span>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
