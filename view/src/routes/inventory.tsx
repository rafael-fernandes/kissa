import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Database, Search, Eye, Trash2, Edit, Plus, RefreshCw, Star, Copy, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar";

interface InventoryItem {
  id: number;
  imageUrl: string;
  tags: string;
  colors: string;
  items: string;
  labels: string;
  optionalInfo: string | null;
  createdAt: string;
  userId: string;
  deepTaggingResult?: {
    tags: string | string[];
    colors: string | any[];
    items: string | any[];
    labels: string | any[];
  };
}

interface GeneratedPost {
  id: number;
  itemId: number;
  itemName: string;
  description: string;
  price: string;
  colorPalette: string;
  createdAt: string;
  userId: string;
  realColors?: any[]; // Cores reais com hexadecimais
}

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"items">("items");
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [generatedPosts, setGeneratedPosts] = useState<GeneratedPost[]>([]);
  const [loading, setLoading] = useState(false);

  // Carregar dados do localStorage
  const loadDataFromLocalStorage = () => {
    try {
      const items = JSON.parse(localStorage.getItem('kissa-inventory') || '[]');
      const posts = JSON.parse(localStorage.getItem('kissa-posts') || '[]');

      setInventoryItems(items);
      setGeneratedPosts(posts);
    } catch (error) {
      console.error("Erro ao carregar dados do localStorage:", error);
      setInventoryItems([]);
      setGeneratedPosts([]);
    }
  };

  // Carregar dados quando a página carrega
  React.useEffect(() => {
    loadDataFromLocalStorage();
  }, []);

  const filteredItems = inventoryItems.filter((item: InventoryItem) => {
    const searchLower = searchTerm.toLowerCase();

    // Buscar no optionalInfo
    if (item.optionalInfo?.toLowerCase().includes(searchLower)) {
      return true;
    }

    // Buscar nas tags do deepTaggingResult
    try {
      if (item.deepTaggingResult?.tags) {
        const tags = Array.isArray(item.deepTaggingResult.tags)
          ? item.deepTaggingResult.tags
          : JSON.parse(item.deepTaggingResult.tags || '[]');

        if (tags.some((tag: string) => tag.toLowerCase().includes(searchLower))) {
          return true;
        }
      }
    } catch (error) {
      console.warn('Erro ao processar tags:', error);
    }

    // Buscar nas cores
    try {
      if (item.deepTaggingResult?.colors) {
        const colors = Array.isArray(item.deepTaggingResult.colors)
          ? item.deepTaggingResult.colors
          : JSON.parse(item.deepTaggingResult.colors || '[]');

        if (colors.some((color: any) => color.name?.toLowerCase().includes(searchLower))) {
          return true;
        }
      }
    } catch (error) {
      console.warn('Erro ao processar cores:', error);
    }

    // Buscar nos items
    try {
      if (item.deepTaggingResult?.items) {
        const items = Array.isArray(item.deepTaggingResult.items)
          ? item.deepTaggingResult.items
          : JSON.parse(item.deepTaggingResult.items || '[]');

        if (items.some((itemData: any) => itemData.name?.toLowerCase().includes(searchLower))) {
          return true;
        }
      }
    } catch (error) {
      console.warn('Erro ao processar items:', error);
    }

    return false;
  });

  const filteredPosts = generatedPosts.filter((post: GeneratedPost) => {
    const searchLower = searchTerm.toLowerCase();

    return (
      post.itemName.toLowerCase().includes(searchLower) ||
      post.description.toLowerCase().includes(searchLower) ||
      post.price.toLowerCase().includes(searchLower) ||
      post.colorPalette.toLowerCase().includes(searchLower)
    );
  });

  const parseJsonField = (field: any) => {
    try {
      if (typeof field === 'string') {
        return JSON.parse(field);
      }
      return field || [];
    } catch {
      return [];
    }
  };

  const handleRefresh = () => {
    loadDataFromLocalStorage();
    toast.success("Dados atualizados!");
  };

  // Função para encontrar o nome do post gerado para um item
  const getItemName = (itemId: number) => {
    const post = generatedPosts.find(post => post.itemId === itemId);
    return post?.itemName || null;
  };

  // Função para remover item do inventário
  const handleDeleteItem = (itemId: number) => {
    try {
      // Remover item do inventário
      const updatedItems = inventoryItems.filter(item => item.id !== itemId);
      setInventoryItems(updatedItems);

      // Remover posts relacionados
      const updatedPosts = generatedPosts.filter(post => post.itemId !== itemId);
      setGeneratedPosts(updatedPosts);

      // Atualizar localStorage
      localStorage.setItem('kissa-inventory', JSON.stringify(updatedItems));
      localStorage.setItem('kissa-posts', JSON.stringify(updatedPosts));

      toast.success("Item removido com sucesso!");
    } catch (error) {
      console.error("Erro ao remover item:", error);
      toast.error("Erro ao remover item. Tente novamente.");
    }
  };

  // Função para remover post gerado
  const handleDeletePost = (postId: number) => {
    try {
      // Remover post
      const updatedPosts = generatedPosts.filter(post => post.id !== postId);
      setGeneratedPosts(updatedPosts);

      // Atualizar localStorage
      localStorage.setItem('kissa-posts', JSON.stringify(updatedPosts));

      toast.success("Post removido com sucesso!");
    } catch (error) {
      console.error("Erro ao remover post:", error);
      toast.error("Erro ao remover post. Tente novamente.");
    }
  };

  // Função para copiar post para área de transferência
  const handleCopyPost = async (post: GeneratedPost) => {
    try {
      // Formatar o post para cópia
      const postText = `${post.itemName}\n\n${post.description}\n\nPreço: ${post.price}\n\nPaleta de Cores:\n${post.colorPalette}`;

      // Copiar para área de transferência
      await navigator.clipboard.writeText(postText);

      toast.success("Post copiado para área de transferência! 📋");
    } catch (error) {
      console.error("Erro ao copiar post:", error);

      // Fallback para navegadores mais antigos
      try {
        const textArea = document.createElement('textarea');
        textArea.value = `${post.itemName}\n\n${post.description}\n\nPreço: ${post.price}\n\nPaleta de Cores:\n${post.colorPalette}`;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);

        toast.success("Post copiado para área de transferência! 📋");
      } catch (fallbackError) {
        console.error("Erro no fallback:", fallbackError);
        toast.error("Erro ao copiar post. Tente novamente.");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Database className="w-12 h-12 text-blue-600 mx-auto mb-4 animate-pulse" />
            <p className="text-gray-600">Carregando inventário...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-16 pb-8">
        <div className="max-w-7xl mx-auto p-6">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center">
              <Database className="w-10 h-10 mr-3 text-blue-600" />
              Inventário Kissa
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Visualize e gerencie todas as peças analisadas e posts gerados
            </p>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Buscar por tags, descrição, nome da peça..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleRefresh} variant="outline">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Atualizar
                </Button>
                <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Link to="/inventory-manager">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Nova Peça
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab("items")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === "items"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                >
                  Inventário Completo ({inventoryItems.length})
                </button>
              </nav>
            </div>

            <div className="p-6">
              {/* Tab: Inventário Completo */}
              {activeTab === "items" && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Inventário Completo
                  </h2>

                  {filteredItems.length === 0 ? (
                    <div className="text-center py-12">
                      <Database className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">
                        {inventoryItems.length === 0
                          ? "Nenhum item no inventário ainda. Use o Gestor de Inventário para adicionar peças!"
                          : "Nenhum item encontrado com essa busca."
                        }
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-6">
                      {filteredItems.map((item: InventoryItem) => {
                        // Buscar o post associado a este item
                        const associatedPost = generatedPosts.find(post => post.itemId === item.id);

                        return (
                          <div key={item.id} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                            {/* Header do Item */}
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b border-gray-200">
                              <div className="flex flex-col lg:flex-row gap-6">
                                {/* Imagem */}
                                <div className="lg:w-48 lg:h-48 flex-shrink-0">
                                  <img
                                    src={item.imageUrl}
                                    alt="Item do inventário"
                                    className="w-full h-full object-cover rounded-lg shadow-md"
                                    onError={(e) => {
                                      e.currentTarget.src = "https://via.placeholder.com/200x200?text=Imagem+Indisponível";
                                    }}
                                  />
                                </div>

                                {/* Informações do Item */}
                                <div className="flex-1 space-y-4">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                        {getItemName(item.id) || item.optionalInfo || `Peça ${item.id}`}
                                      </h3>
                                      <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <span>ID: #{item.id}</span>
                                        <span>•</span>
                                        <span>Criado em {new Date(item.createdAt).toLocaleDateString('pt-BR')}</span>
                                      </div>
                                    </div>
                                    <div className="flex gap-2">
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-red-600 hover:text-red-700"
                                        onClick={() => {
                                          if (confirm(`Tem certeza que deseja excluir "${getItemName(item.id) || item.optionalInfo || `Peça ${item.id}`}"?`)) {
                                            handleDeleteItem(item.id);
                                          }
                                        }}
                                      >
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Excluir
                                      </Button>
                                    </div>
                                  </div>

                                  {/* Tags */}
                                  <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Tags:</h4>
                                    <div className="flex flex-wrap gap-2">
                                      {parseJsonField(item.deepTaggingResult?.tags).map((tag: string, index: number) => (
                                        <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Cores */}
                                  <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Cores:</h4>
                                    <div className="text-sm text-gray-600">
                                      {(() => {
                                        try {
                                          const colors = parseJsonField(item.deepTaggingResult?.colors);
                                          if (colors && colors.length > 0) {
                                            return colors.map((color: any) => color.name || color.color || color).join(', ');
                                          }
                                          return 'Nenhuma cor detectada';
                                        } catch (error) {
                                          return 'Erro ao processar cores';
                                        }
                                      })()}
                                    </div>
                                  </div>

                                  {/* Informações adicionais */}
                                  {item.optionalInfo && (
                                    <div>
                                      <h4 className="font-medium text-gray-700 mb-2">Informações:</h4>
                                      <p className="text-gray-600">{item.optionalInfo}</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Post Associado */}
                            {associatedPost ? (
                              <div className="p-6 bg-gray-50">
                                <div className="flex items-center justify-between mb-4">
                                  <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                                    <Smartphone className="w-5 h-5 mr-2 text-purple-600" />
                                    Post do Instagram
                                  </h4>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleCopyPost(associatedPost)}
                                    className="text-green-600 hover:text-green-700"
                                  >
                                    <Copy className="w-4 h-4 mr-2" />
                                    Copiar Post
                                  </Button>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                  {/* Descrição e Preço */}
                                  <div className="space-y-4">
                                    <div>
                                      <h5 className="font-medium text-gray-700 mb-2">Descrição:</h5>
                                      <p className="text-gray-600 bg-white p-3 rounded border">{associatedPost.description}</p>
                                    </div>
                                    <div>
                                      <h5 className="font-medium text-gray-700 mb-2">Preço:</h5>
                                      <p className="text-2xl font-bold text-green-600">{associatedPost.price}</p>
                                    </div>
                                  </div>

                                  {/* Paleta de Cores */}
                                  <div>
                                    <h5 className="font-medium text-gray-700 mb-2">Paleta de Cores:</h5>
                                    <div className="text-sm text-gray-600">
                                      {(() => {
                                        try {
                                          if (associatedPost.realColors && associatedPost.realColors.length > 0) {
                                            // Cores reais com hexadecimais
                                            return associatedPost.realColors.map((color: any) => color.name || color).join(', ');
                                          } else {
                                            // Fallback para colorPalette como texto
                                            return associatedPost.colorPalette.split('\n').join(', ');
                                          }
                                        } catch (error) {
                                          return 'Erro ao processar cores';
                                        }
                                      })()}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="p-6 bg-yellow-50 border-t border-yellow-200">
                                <div className="text-center">
                                  <Smartphone className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                                  <p className="text-yellow-800 text-sm">
                                    Nenhum post associado a este item.
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
