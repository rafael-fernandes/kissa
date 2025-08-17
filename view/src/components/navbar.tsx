import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import { User, LogIn, Menu, X, Database, Smartphone } from "lucide-react";
import { useOptionalUser } from "../lib/hooks";

export function Navbar() {
  const user = useOptionalUser();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo e Nome da Marca */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Kissa</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Início
            </Link>
            <Link
              to="/inventory-manager"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
            >
              <Database className="w-4 h-4 mr-1" />
              Inventário
            </Link>
            <Link
              to="/instagram-generator"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
            >
              <Smartphone className="w-4 h-4 mr-1" />
              Gerador de Posts
            </Link>
            <span className="text-gray-400 text-sm px-3 py-2">
              Mais ferramentas em breve
            </span>
          </div>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-700 hidden sm:block">
                  Olá, {user.name || user.email}
                </span>
                <Link to="/profile">
                  <Button variant="outline" size="sm" className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Perfil
                  </Button>
                </Link>
              </div>
            ) : (
              <Link to="/oauth/start">
                <Button size="sm" className="flex items-center">
                  <LogIn className="w-4 h-4 mr-2" />
                  Entrar
                </Button>
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Início
            </Link>
            <Link
              to="/inventory-manager"
              className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium flex items-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Database className="w-4 h-4 mr-2" />
              Inventário
            </Link>
            <Link
              to="/instagram-generator"
              className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium flex items-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Smartphone className="w-4 h-4 mr-2" />
              Gerador de Posts
            </Link>
            <div className="text-gray-400 text-sm px-3 py-2">
              Mais ferramentas em breve
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
