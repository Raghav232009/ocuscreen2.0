import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "@tanstack/react-router";
import { Eye, LogIn, LogOut, Moon, Sun, User } from "lucide-react";
import { useTheme } from "next-themes";

export function Header() {
  const { isLoggedIn, isInitializing, isLoggingIn, login, logout, principal } =
    useAuth();
  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle"
      data-ocid="app.header"
    >
      {/* Top nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            data-ocid="app.home_link"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/15 transition-smooth">
              <Eye className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-semibold text-lg tracking-tight text-foreground">
                OcuScreen<span className="text-primary">+</span>
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-body">
                Eye Health Screening
              </span>
            </div>
          </Link>

          {/* Center nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            <Link
              to="/screen"
              className="px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
              activeProps={{ className: "bg-muted text-foreground" }}
              data-ocid="nav.screen_link"
            >
              New Screening
            </Link>
            {isLoggedIn && (
              <>
                <Link
                  to="/history"
                  className="px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
                  activeProps={{ className: "bg-muted text-foreground" }}
                  data-ocid="nav.history_link"
                >
                  History
                </Link>
                <Link
                  to="/compare"
                  className="px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
                  activeProps={{ className: "bg-muted text-foreground" }}
                  data-ocid="nav.compare_link"
                >
                  Compare
                </Link>
              </>
            )}
            <Link
              to="/settings"
              className="px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
              activeProps={{ className: "bg-muted text-foreground" }}
              data-ocid="nav.settings_link"
            >
              Settings
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              data-ocid="app.theme_toggle"
              className="h-9 w-9"
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Auth state */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted/60 border border-border">
                  <User
                    className="h-3.5 w-3.5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-mono text-muted-foreground truncate max-w-[100px]">
                    {principal ? `${principal.slice(0, 8)}…` : "Logged in"}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="h-9 font-body"
                  data-ocid="app.logout_button"
                >
                  <LogOut className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="hidden sm:flex text-xs font-body text-muted-foreground border-dashed"
                >
                  Guest
                </Badge>
                <Button
                  size="sm"
                  onClick={login}
                  disabled={isInitializing || isLoggingIn}
                  className="h-9 font-body"
                  data-ocid="app.login_button"
                >
                  <LogIn className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                  {isInitializing
                    ? "Loading…"
                    : isLoggingIn
                      ? "Signing in…"
                      : "Sign in"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
