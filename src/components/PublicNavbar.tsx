import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Home, Info, LogIn, Menu, X } from 'lucide-react';

interface PublicNavbarProps {
  currentPath?: string;
}

export function PublicNavbar({ currentPath = '/' }: PublicNavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isMobileMenuOpen && !target.closest('nav')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-card/80 backdrop-blur-xl border-b border-border/30 shadow-sm">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 flex items-center justify-center">
              <img src="/favicon.ico" alt="Safelet" className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-primary">
                Safelet
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">save.spend.learn</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => window.location.href = '/'} 
              className={`transition-colors ${
                currentPath === '/' 
                  ? 'text-primary font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => window.location.href = '/about'} 
              className={`transition-colors ${
                currentPath === '/about' 
                  ? 'text-primary font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
            >
              About
            </button>
            <button 
              onClick={() => window.location.href = '/auth'} 
              className={`transition-colors ${
                currentPath === '/auth' 
                  ? 'text-primary font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
            >
              Sign In
            </button>
            <button 
              onClick={() => window.location.href = '/auth'} 
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <div className="p-1 bg-white/50 rounded-lg border border-gray-200 shadow-sm">
              <ThemeToggle />
            </div>
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden p-2 h-8 w-8"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border/30 bg-card/95 backdrop-blur-sm">
            <div className="px-3 py-4 space-y-3">
              <button
                onClick={() => {
                  window.location.href = '/';
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors w-full text-left ${
                  currentPath === '/' 
                    ? 'bg-primary/10 text-primary font-semibold' 
                    : 'hover:bg-accent'
                }`}
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </button>
              <button
                onClick={() => {
                  window.location.href = '/about';
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors w-full text-left ${
                  currentPath === '/about' 
                    ? 'bg-primary/10 text-primary font-semibold' 
                    : 'hover:bg-accent'
                }`}
              >
                <Info className="h-4 w-4" />
                <span>About</span>
              </button>
              <button
                onClick={() => {
                  window.location.href = '/auth';
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors w-full text-left ${
                  currentPath === '/auth' 
                    ? 'bg-primary/10 text-primary font-semibold' 
                    : 'hover:bg-accent'
                }`}
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </button>
              <div className="pt-2">
                <button
                  onClick={() => {
                    window.location.href = '/auth';
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground px-4 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  <LogIn className="h-4 w-4" />
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}


