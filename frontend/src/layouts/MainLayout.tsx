import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/AuthContext";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-4">
        <h1 className="text-xl font-bold mb-6">EduPlatform</h1>

        <nav className="flex flex-col gap-2">
          <Button variant="ghost" className="justify-start">
            Dashboard
          </Button>

          <Button variant="ghost" className="justify-start">
            Usuarios
          </Button>

          <Button variant="ghost" className="justify-start">
            Cursos
          </Button>

          <Button variant="ghost" className="justify-start">
            Pagos
          </Button>
        </nav>
      </aside>

      {/* Contenido */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">
          <input
            className="border rounded px-3 py-1 w-80"
            placeholder="Buscar..."
          />

          <div className="flex items-center gap-4">
            <span>{user?.email ?? "Invitado"}</span>

            <Button variant="outline" onClick={logout}>
              Salir
            </Button>
          </div>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}