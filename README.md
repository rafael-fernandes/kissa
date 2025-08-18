# 🛍️ Kissa - Gestão Inteligente de Inventário para Brechós

## 📋 Descrição

**Kissa** é uma solução completa de gestão inteligente de inventário para brechós, desenvolvida como projeto do curso da Deco. A aplicação combina análise de imagens com IA e geração automática de posts para Instagram.

## ✨ Funcionalidades Principais

### 🔍 **Análise Inteligente de Imagens**
- **Deep Tagging**: Análise automática de peças usando Lykdat API
- **Identificação de Cores**: Detecção automática de paletas de cores
- **Categorização**: Classificação inteligente de itens por categoria
- **Tags Automáticas**: Geração de tags relevantes para cada peça

### 📱 **Geração Automática de Posts**
- **Posts para Instagram**: Criação automática de descrições atrativas
- **Precificação Inteligente**: Sugestão de preços baseada em análise de mercado
- **Paletas de Cores**: Descrição detalhada das cores predominantes
- **Copy Otimizado**: Textos persuasivos para aumentar vendas

### 🗄️ **Gestão de Inventário**
- **Upload de Imagens**: Interface intuitiva para adicionar novas peças
- **Workflow Integrado**: Processo automatizado de análise → geração → salvamento
- **Armazenamento Local**: Persistência de dados usando localStorage
- **Busca e Filtros**: Sistema de busca avançado no inventário

## 🏗️ Arquitetura Técnica

### **Backend (Deco MCP Server)**
- **Runtime**: Cloudflare Workers + Deco Runtime
- **Tools**: Sistema de ferramentas MCP para análise e geração
- **AI Integration**: Integração com OpenAI via Deco AI Gateway
- **API Externa**: Lykdat Deep Tagging API para análise de imagens

### **Frontend (React + TypeScript)**
- **Framework**: React 18 com TypeScript
- **Roteamento**: TanStack Router para navegação type-safe
- **Estado**: TanStack Query para gerenciamento de estado do servidor
- **UI**: Tailwind CSS + shadcn/ui para interface moderna
- **RPC**: Comunicação tipada com o backend via Deco RPC

### **Integrações**
- **Deco AI Gateway**: Acesso a modelos de IA sem configuração
- **Lykdat API**: Análise profissional de imagens para moda
- **OAuth**: Sistema de autenticação integrado com Deco

## 🚀 Como Usar

### **1. Configuração Inicial**
```bash
# Clone o repositório
git clone <repository-url>
cd kissa

# Instale as dependências
npm install

# Configure o projeto Deco
npm run configure
```

### **2. Desenvolvimento**
```bash
# Inicie o servidor de desenvolvimento
npm run dev

# O app estará disponível em:
# Frontend: http://localhost:4000
# Backend: http://localhost:8787
```

### **3. Deploy**
```bash
# Deploy para produção
npm run deploy

# O app estará disponível em:
# https://kissa.deco.page
```

## 📱 Fluxo de Trabalho

### **1. Upload de Imagem**
- Usuário faz upload de uma foto da peça
- Sistema inicia análise automática

Utilize as URLs de teste:

* https://raw.githubusercontent.com/rafael-fernandes/deco-assets/main/vestido-pepsi.png
* https://raw.githubusercontent.com/rafael-fernandes/deco-assets/main/blusinha-florida.png
* https://raw.githubusercontent.com/rafael-fernandes/deco-assets/main/blazer-zara.png
* https://raw.githubusercontent.com/rafael-fernandes/deco-assets/main/blusinha-colorida.png
* https://raw.githubusercontent.com/rafael-fernandes/deco-assets/main/blusinha-pb.png
* https://raw.githubusercontent.com/rafael-fernandes/deco-assets/main/shortinho.png
* https://raw.githubusercontent.com/rafael-fernandes/deco-assets/main/jaqueta-amarela.png
* https://raw.githubusercontent.com/rafael-fernandes/deco-assets/main/regata.png

### **2. Análise Inteligente**
- **Deep Tagging**: Identifica cores, categorias e características
- **Processamento**: Extrai informações relevantes da imagem

### **3. Geração de Post**
- **IA**: Cria descrição atrativa baseada na análise
- **Precificação**: Sugere preço competitivo para o mercado
- **Paleta**: Define cores predominantes para o post

### **4. Salvamento**
- **Persistência**: Salva item e post no inventário

## 🛠️ Ferramentas Disponíveis

### **✅ Implementadas**
- **Gestor de Inventário**: Workflow completo de análise e geração
- **Análise de Imagens**: Deep tagging com Lykdat API
- **Gerador de Posts**: IA para criação de conteúdo do Instagram
- **Sistema de Busca**: Busca no inventário

## 🔧 Tecnologias Utilizadas

### **Backend**
- **Deco Runtime**: Framework MCP para Cloudflare Workers
- **Cloudflare Workers**: Runtime serverless
- **Zod**: Validação de schemas TypeScript
- **OpenAI API**: Modelos de IA para geração de conteúdo

### **Frontend**
- **React 18**: Framework de interface
- **TypeScript**: Tipagem estática
- **Tailwind CSS**: Framework de CSS utilitário
- **shadcn/ui**: Componentes de UI modernos
- **TanStack Query**: Gerenciamento de estado
- **TanStack Router**: Roteamento type-safe

### **Integrações**
- **Deco Platform**: Autenticação e AI Gateway
- **Lykdat API**: Análise profissional de imagens
- **localStorage**: Persistência de dados local

## 📊 Estrutura do Projeto

```
kissa/
├── server/                 # Backend Deco MCP Server
│   ├── main.ts            # Ponto de entrada do servidor
│   ├── tools.ts           # Definição das ferramentas MCP
│   ├── workflows.ts       # Fluxos de trabalho automatizados
│   └── deco.gen.ts        # Tipos gerados automaticamente
├── view/                   # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── routes/        # Páginas da aplicação
│   │   ├── lib/           # Utilitários e hooks
│   │   └── main.tsx       # Ponto de entrada React
│   └── package.json       # Dependências do frontend
└── package.json            # Workspace root
```

## 🎯 Casos de Uso

### **Para Brechós**
- **Gestão Eficiente**: Organização automática do inventário
- **Posts Profissionais**: Conteúdo de qualidade para redes sociais
- **Precificação Inteligente**: Preços competitivos baseados em análise

## 🤝 Contribuição

Este é um projeto de curso da Deco. Para contribuições ou dúvidas:

1. **Issues**: Reporte bugs ou sugestões
2. **Discussions**: Participe de discussões sobre funcionalidades
3. **Pull Requests**: Envie melhorias e correções
