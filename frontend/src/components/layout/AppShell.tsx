import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { BookOpen, LogIn, LogOut, Moon, SunMedium, UserCircle2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function AppShell() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState<'dark' | 'light'>(() => localStorage.getItem('edu-theme') === 'light' ? 'light' : 'dark');

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem('edu-theme', theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <img
            className="brand-logo"
            src="/logo.svg"
            alt="Instituto CEC"
            onError={(event) => {
              const img = event.currentTarget as HTMLImageElement;
              img.style.display = 'none';
            }}
          />
          <BookOpen size={24} />
          <div>
            <p className="eyebrow">Instituto CEC</p>
            <h1>Instituto CEC</h1>
          </div>
        </div>

        <nav className="nav-links" aria-label="Navegación principal">
          <NavLink to="/" end>
            Inicio
          </NavLink>
          <NavLink to="/cursos">Cursos</NavLink>
          {user ? (
            <>
              <NavLink to="/mis-cursos">Mi área</NavLink>
              <NavLink to="/progreso">Progreso</NavLink>
              <NavLink to="/membresia">Membresía</NavLink>
              {user.role === 'ADMIN' ? <NavLink to="/admin">Admin</NavLink> : null}
            </>
          ) : (
            <>
              <NavLink to="/login">Acceder</NavLink>
              <NavLink to="/register">Crear cuenta</NavLink>
            </>
          )}
        </nav>

        <div className="topbar-actions">
          {user ? (
            <>
              <span className="user-pill">
                <UserCircle2 size={18} /> {user.name}
              </span>
              <button type="button" className="ghost-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                {theme === 'dark' ? <SunMedium size={16} /> : <Moon size={16} />}
              </button>
              <button type="button" className="ghost-button" onClick={logout}>
                <LogOut size={16} /> Salir
              </button>
            </>
          ) : (
            <>
              <NavLink className="ghost-button" to="/register">
                Crear cuenta
              </NavLink>
              <NavLink className="primary-button" to="/login">
                <LogIn size={16} /> Entrar
              </NavLink>
            </>
          )}
        </div>
      </header>

      <main className="page-shell">
        <Outlet />
      </main>

      <footer className="footer">
        <p>Instituto CEC © 2026 · Cursos, Estándares de Competencia o Preparatoria.</p>
      </footer>
    </div>
  );
}
