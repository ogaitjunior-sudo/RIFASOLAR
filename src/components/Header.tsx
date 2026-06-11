import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  CircleHelp,
  Home,
  LogIn,
  Menu,
  RefreshCw,
  ShoppingCart,
  Tickets,
  Trophy,
  User,
  Wrench,
  X,
} from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { getCurrentUser, logout } from "@/lib/api";
import type { PublicUser } from "@/lib/types";

const nav = [
  { to: "/", label: "Início", icon: Home },
  { to: "/rifas", label: "Rifas", icon: Tickets },
  { to: "/loja", label: "Loja", icon: ShoppingCart },
  { to: "/sobre", label: "Como Funciona", icon: CircleHelp },
  { to: "/vencedores", label: "Ganhadores", icon: Trophy },
  { to: "/contato", label: "Contato", icon: Wrench },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<PublicUser | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const refreshUser = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (active) setUser(currentUser);
      } catch {
        if (active) setUser(null);
      }
    };

    const onAuthChanged = (event: Event) => {
      const detail = (event as CustomEvent<{ user?: PublicUser | null }>).detail;
      if (detail && "user" in detail) setUser(detail.user ?? null);
      void refreshUser();
    };

    void refreshUser();
    window.addEventListener("lsb-auth-changed", onAuthChanged);
    window.addEventListener("focus", onAuthChanged);

    return () => {
      active = false;
      window.removeEventListener("lsb-auth-changed", onAuthChanged);
      window.removeEventListener("focus", onAuthChanged);
    };
  }, []);

  const onLogout = async () => {
    await logout();
    setUser(null);
    setOpen(false);
    window.dispatchEvent(new CustomEvent("lsb-auth-changed", { detail: { user: null } }));
    await navigate({ to: "/" });
  };

  const clearCacheAndRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    setOpen(false);

    try {
      if ("caches" in window) {
        const cacheNames = await window.caches.keys();
        await Promise.all(cacheNames.map((cacheName) => window.caches.delete(cacheName)));
      }

      if ("serviceWorker" in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((registration) => registration.unregister()));
      }
    } catch (error) {
      console.warn("Não foi possível limpar todo o cache do navegador.", error);
    } finally {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set("refresh", Date.now().toString());
      window.location.replace(nextUrl.toString());
    }
  };

  return (
    <header className="site-header sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/60">
      <div className="container mx-auto px-4 lg:px-8 flex h-20 items-center justify-between">
        <Logo size="md" variant="header" />

        <nav className="site-nav-bar hidden lg:flex items-center">
          {nav.map((n) => {
            const Icon = n.icon;

            return (
              <Link
                key={n.to}
                to={n.to}
                className="site-nav-link group"
                activeProps={{ className: "site-nav-link-active" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                <Icon className="site-nav-icon" />
                <span className="site-nav-label">{n.label}</span>
                <span className="site-nav-underline" />
              </Link>
            );
          })}
        </nav>

        <div className="site-header-actions hidden lg:flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-foreground hover:text-primary"
            onClick={clearCacheAndRefresh}
            disabled={refreshing}
            aria-label="Limpar cache e atualizar"
            title="Limpar cache e atualizar"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
            Atualizar
          </Button>
          {user ? (
            <>
              {user.role === "admin" && (
                <Button asChild variant="ghost" size="sm" className="text-primary">
                  <Link to="/admin">Admin</Link>
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="text-foreground hover:text-primary"
                onClick={onLogout}
              >
                Sair
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="text-foreground hover:text-primary"
              >
                <Link to="/login">
                  <LogIn className="h-4 w-4 mr-2" />
                  Entrar
                </Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="site-account-button bg-gradient-gold text-background hover:opacity-90 shadow-gold gold-shine font-semibold"
              >
                <Link to="/cadastro">
                  <User className="h-4 w-4 mr-2" />
                  Criar Conta
                </Link>
              </Button>
            </>
          )}
        </div>

        <button
          className="lg:hidden text-foreground p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl animate-fade-up">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {nav.map((n) => {
              const Icon = n.icon;

              return (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="site-mobile-nav-link"
                  activeProps={{ className: "site-mobile-nav-link-active" }}
                  activeOptions={{ exact: n.to === "/" }}
                >
                  <Icon className="h-4 w-4" />
                  {n.label}
                </Link>
              );
            })}
            <Button
              type="button"
              variant="outline"
              className="w-full justify-center border-gold/40"
              onClick={clearCacheAndRefresh}
              disabled={refreshing}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
              Limpar cache
            </Button>
            {user?.role === "admin" && (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-widest text-primary py-2"
              >
                Admin
              </Link>
            )}
            <div className="flex gap-3 pt-4 border-t border-border/40">
              {user ? (
                <Button variant="outline" className="flex-1 border-gold/40" onClick={onLogout}>
                  Sair
                </Button>
              ) : (
                <>
                  <Button asChild variant="outline" className="flex-1 border-gold/40">
                    <Link to="/login" onClick={() => setOpen(false)}>
                      Entrar
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="site-account-button flex-1 bg-gradient-gold text-background"
                  >
                    <Link to="/cadastro" onClick={() => setOpen(false)}>
                      Criar Conta
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
