import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-provider";
import { Moon, Sun, Wallet, LogOut, Menu } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  user?: { username: string; balance?: string };
  onDeposit?: () => void;
  onLogout?: () => void;
}

export function Header({ user, onDeposit, onLogout }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [, setLocation] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b backdrop-blur-lg bg-background/80">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/">
          <a className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-transform" data-testid="link-home">
            <div className="w-10 h-10 rounded-md bg-gradient-primary-gold flex items-center justify-center">
              <span className="text-white font-display font-bold text-xl">C</span>
            </div>
            <span className="font-display font-bold text-xl gradient-text-primary-gold hidden sm:inline">
              CASINO
            </span>
          </a>
        </Link>

        <div className="flex items-center gap-2">
          {user && (
            <>
              <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-md bg-card border border-card-border">
                <Wallet className="w-4 h-4 text-gold" />
                <span className="font-display font-bold text-gold text-lg" data-testid="text-balance">
                  {user.balance || "0.00"} PKR
                </span>
              </div>
              
              <Button
                onClick={onDeposit}
                className="gradient-primary-gold text-white font-semibold"
                data-testid="button-deposit"
              >
                Deposit Now
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="ghost" data-testid="button-user-menu">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                        {user.username.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="font-semibold" data-testid="text-username">{user.username}</span>
                      <span className="text-sm text-muted-foreground md:hidden">
                        Balance: <span className="text-gold font-bold">{user.balance || "0.00"} PKR</span>
                      </span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setLocation("/profile")} data-testid="button-profile">
                    <Wallet className="mr-2 h-4 w-4" />
                    My Wallet
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onLogout} data-testid="button-logout">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}

          {!user && (
            <>
              <Button
                variant="ghost"
                onClick={() => setLocation("/login")}
                data-testid="button-login"
              >
                Login
              </Button>
              <Button
                onClick={() => setLocation("/register")}
                className="gradient-primary-gold text-white font-semibold"
                data-testid="button-register"
              >
                Register
              </Button>
            </>
          )}

          <Button
            size="icon"
            variant="ghost"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
