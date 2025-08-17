import { createRoute, Link, type RootRoute } from "@tanstack/react-router";
import { ArrowLeft, User } from "lucide-react";
import { useUser } from "@/lib/hooks";
import LoggedProvider from "@/components/logged-provider";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";

function ProfileContent() {
  const { data: user } = useUser();

  return (
    <div className="max-w-2xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="p-0 hover:bg-gray-100 text-gray-600 hover:text-gray-900"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Início</span>
          </Link>
        </Button>
      </div>

      {/* Profile Card */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
            {user.avatar
              ? (
                <img
                  src={user.avatar}
                  alt={user.name || "Usuário"}
                  className="w-12 h-12 rounded-full object-cover"
                />
              )
              : <User className="w-6 h-6 text-gray-400" />}
          </div>
          <div>
            <h1 className="text-lg font-medium text-gray-900">Perfil do Usuário</h1>
            <p className="text-sm text-gray-500">Informações da conta</p>
          </div>
        </div>

        {/* User Information */}
        <div className="space-y-4">
          <div className="flex justify-between py-2">
            <span className="text-sm text-gray-500">Nome</span>
            <span className="text-sm text-gray-900">
              {user.name || "Não informado"}
            </span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-sm text-gray-500">Email</span>
            <span className="text-sm text-gray-900">{user.email}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-sm text-gray-500">ID</span>
            <span className="text-sm text-gray-400 font-mono">{user.id}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-gray-200">
          <Button
            asChild
            size="sm"
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Link to="/">Início</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <a href="/oauth/logout">Sair</a>
          </Button>
        </div>
      </div>
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16 p-6">
        <LoggedProvider>
          <ProfileContent />
        </LoggedProvider>
      </div>
    </div>
  );
}

export default (parentRoute: RootRoute) =>
  createRoute({
    path: "/profile",
    component: ProfilePage,
    getParentRoute: () => parentRoute,
  });
