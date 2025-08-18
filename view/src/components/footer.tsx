import React from "react";
import { Link } from "@tanstack/react-router";
import { Instagram, Mail, Heart } from "lucide-react";
import { scrollToTop } from "../lib/utils";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              <span className="text-xl font-bold">Kissa</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Plataforma completa para gestão inteligente de brechós.
              Análise de imagens com IA, geração de posts e controle de inventário em um só lugar.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:contato@kissa.com.br"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Ferramentas */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Ferramentas</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/inventory-manager"
                  className="text-gray-300 hover:text-white transition-colors"
                  onClick={scrollToTop}
                >
                  Gestor de Inventário
                </Link>
              </li>
              <li>
                <Link
                  to="/inventory"
                  className="text-gray-300 hover:text-white transition-colors"
                  onClick={scrollToTop}
                >
                  Visualizar Inventário
                </Link>
              </li>
              <li>
                <span className="text-gray-500">Análise de Tendências</span>
              </li>
              <li>
                <span className="text-gray-500">Relatórios Avançados</span>
              </li>
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Suporte</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-white transition-colors"
                  onClick={scrollToTop}
                >
                  Início
                </Link>
              </li>
              <li>
                <a
                  href="mailto:suporte@kissa.com.br"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contato
                </a>
              </li>
              <li>
                <span className="text-gray-500">Documentação</span>
              </li>
              <li>
                <span className="text-gray-500">FAQ</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Kissa. Todos os direitos reservados.
          </p>
          <p className="text-gray-400 text-sm flex items-center mt-4 md:mt-0">
            Feito com <Heart className="w-4 h-4 mx-1 text-red-500" /> para brechós
          </p>
        </div>
      </div>
    </footer>
  );
}
