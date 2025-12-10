import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { BookOpen, LayoutDashboard, Library, QrCode, Settings, LogOut, User } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Navbar() {
  const { user, role, username, signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/books', label: 'Books', icon: Library },
    { path: '/scan', label: 'Scan QR', icon: QrCode },
    ...(role === 'admin' ? [{ path: '/admin', label: 'Manage Books', icon: Settings }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/30 glass">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-primary rounded-xl blur-lg opacity-40 group-hover:opacity-70 transition-opacity" />
            <div className="relative p-2 bg-primary/20 rounded-xl border border-primary/30">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
          </div>
          <span className="font-heading text-xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            LibraryHub
          </span>
        </Link>

        {user && (
          <>
            <nav className="hidden md:flex items-center gap-2">
              {navLinks.map(({ path, label, icon: Icon }) => (
                <Button
                  key={path}
                  variant={isActive(path) ? 'default' : 'ghost'}
                  size="sm"
                  asChild
                  className={isActive(path) ? '' : 'hover:bg-primary/10'}
                >
                  <Link to={path} className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                </Button>
              ))}
            </nav>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="glass" size="sm" className="gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <User className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="hidden sm:inline">{username}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 glass border-border/50">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span className="font-heading">{username}</span>
                    <span className="text-xs text-muted-foreground capitalize font-normal">{role}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <div className="md:hidden">
                  {navLinks.map(({ path, label, icon: Icon }) => (
                    <DropdownMenuItem key={path} asChild className="focus:bg-primary/10">
                      <Link to={path} className="flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        {label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator className="bg-border/50" />
                </div>
                <DropdownMenuItem onClick={signOut} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}

        {!user && (
          <Button asChild className="glow-primary">
            <Link to="/auth">Sign In</Link>
          </Button>
        )}
      </div>
    </header>
  );
}
