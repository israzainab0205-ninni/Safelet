import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useAuth } from '@/hooks/useAuth';
import { mockDataService } from '@/services/mockData';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Home, 
  Info, 
  User, 
  CreditCard, 
  GraduationCap, 
  Target, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Wallet,
  TrendingUp,
  Heart,
  ChevronDown
} from 'lucide-react';

interface AuthenticatedNavbarProps {
  currentView: 'parent' | 'child';
  onViewChange: (view: 'parent' | 'child') => void;
}

export function AuthenticatedNavbar({ currentView, onViewChange }: AuthenticatedNavbarProps) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [children, setChildren] = useState<any[]>([]);
  const [activeChildId, setActiveChildId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchUserProfile();
    }
  }, [user]);

  const fetchUserProfile = async () => {
    if (!user) return;
    try {
      // Get user profile from mock data service
      const profile = mockDataService.getUserById(user.id);
      if (profile) {
        setUserProfile(profile);
      } else {
        // If user not found, try to get current user
        const currentUser = mockDataService.getCurrentUser();
        if (currentUser) {
          setUserProfile(currentUser);
        }
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    }
  };

  // Always load ALL children — needed for persistent child switcher dropdown
  useEffect(() => {
    const loadChildren = () => {
      // Get all children regardless of current view
      const kids = mockDataService.getUsers().filter(u => u.role === 'child');
      setChildren(kids);
      // Auto-select first child if none selected
      if ((!activeChildId || !kids.find(c => c.id === activeChildId)) && kids.length > 0) {
        setActiveChildId(kids[0].id);
      }
    };

    loadChildren();
    const interval = setInterval(loadChildren, 2000);
    return () => clearInterval(interval);
  }, [userProfile, activeChildId]);

  const switchToParent = () => {
    const parentUser = mockDataService.getUsers().find(u => u.role === 'parent');
    if (parentUser) {
      mockDataService.setCurrentUser(parentUser.id);
    }
    onViewChange('parent');
    fetchUserProfile();
    // Refresh children list when switching to parent
    setTimeout(() => {
      if (parentUser) {
        const kids = mockDataService.getChildrenByParentId(parentUser.id);
        setChildren(kids);
      }
    }, 100);
  };

  const switchToChild = (childId?: string) => {
    let id = childId || activeChildId || (children.length > 0 ? children[0].id : null);
    if (!id) return;
    mockDataService.setCurrentUser(id);
    setActiveChildId(id);
    onViewChange('child');
    fetchUserProfile();
  };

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

  const parentTabs = [
    { id: 'home', label: 'Home', icon: Home, path: '/' },
    { id: 'about', label: 'About', icon: Info, path: '/about' },
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/dashboard' },
    { id: 'children', label: 'Children', icon: User, path: '/children' },
    { id: 'allowances', label: 'Allowances', icon: CreditCard, path: '/allowances' },
    { id: 'savings', label: 'Savings', icon: GraduationCap, path: '/savings' },
    { id: 'insights', label: 'Insights', icon: TrendingUp, path: '/insights' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
    { id: 'giving', label: 'Generosity', icon: Heart, path: '/giving' },
    { id: 'guide', label: 'Guide', icon: Info, path: '/guide' }
  ];

  const childTabs = [
    { id: 'home', label: 'Home', icon: Home, path: '/' },
    { id: 'about', label: 'About', icon: Info, path: '/about' },
    { id: 'dashboard', label: 'My Money', icon: Wallet, path: '/dashboard' },
    { id: 'goals', label: 'Goals', icon: Target, path: '/goals' },
    { id: 'savings', label: 'Savings', icon: GraduationCap, path: '/savings' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
    { id: 'giving', label: 'Generosity', icon: Heart, path: '/giving' },
    { id: 'guide', label: 'Guide', icon: Info, path: '/guide' }
  ];

  const currentTabs = currentView === 'parent' ? parentTabs : childTabs;

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b-2 border-border shadow-md">
      <div className="container mx-auto px-4">
        {/* Row 1: Logo & Utilities */}
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => navigate('/')}
            >
              <img src="/favicon.ico" alt="Safelet" className="w-14 h-14 transform group-hover:scale-110 transition-transform drop-shadow-sm" />
              <div className="hidden sm:block">
                <h1 className="text-2xl font-black text-primary tracking-tighter">Safelet</h1>
                <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-[0.2em] leading-none">SAVE.SPEND.LEARN</p>
              </div>
            </div>

            {/* View Toggle - Now easier to see */}
            {/* Always on for demo purposes */}
            <div className="hidden md:flex items-center bg-muted/50 rounded-full p-1 border border-border ml-2">
              <button
                onClick={() => switchToParent()}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${
                  currentView === 'parent' 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Parent
              </button>
              <button
                onClick={() => switchToChild()}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${
                  currentView === 'child' 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Child
              </button>
            </div>

            {/* Child Account Switcher - ALWAYS VISIBLE */}
            {children.length > 0 && (
              <div className="hidden lg:flex items-center ml-2">
                <Select
                  value={currentView === 'child' ? (activeChildId || undefined) : undefined}
                  onValueChange={(v) => { setActiveChildId(v); switchToChild(v); }}
                >
                  <SelectTrigger className="w-[200px] h-9 rounded-full border-2 border-primary/20 bg-primary/5 hover:bg-primary/10 text-xs font-bold transition-all shadow-sm gap-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <Avatar className="h-5 w-5 shrink-0 border border-primary/20">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${children.find(c => c.id === activeChildId)?.name || 'child'}`} />
                        <AvatarFallback className="text-[8px]">{children.find(c => c.id === activeChildId)?.name?.charAt(0) || '?'}</AvatarFallback>
                      </Avatar>
                      <span className="truncate text-foreground/80">
                        {children.find(c => c.id === activeChildId)?.name || 'Switch Child'}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-primary shrink-0" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl shadow-2xl border-2 border-primary/10 p-1">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-2 py-1">Switch Child Account</p>
                    {children.map((child) => (
                      <SelectItem key={child.id} value={child.id} className="rounded-xl py-2 my-0.5 cursor-pointer">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-7 w-7 border-2 border-primary/10">
                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${child.name}`} />
                            <AvatarFallback className="text-xs">{child.name?.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-bold">{child.name}</p>
                            <p className="text-[10px] text-muted-foreground">₹{child.balance || '0.00'}</p>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Desktop Right side */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/30 border border-border mr-2 ring-1 ring-primary/5">
              <Avatar className="h-7 w-7 border-2 border-primary/10 shadow-sm">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userProfile?.name || user?.email}`} />
                <AvatarFallback className="text-[10px]">{userProfile?.name?.charAt(0) || 'U'}</AvatarFallback>
              </Avatar>
              <span className="text-xs font-bold max-w-[100px] truncate text-foreground/90">
                {userProfile?.name || user?.email?.split('@')[0]}
              </span>
            </div>

            <div className="flex items-center gap-1 bg-muted/50 rounded-full p-1 border border-border shadow-inner">
              <div className="p-1.5"><ThemeToggle /></div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-full hover:bg-muted p-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Row 2: Navigation Links (Desktop Only) */}
        <div className="hidden md:flex flex-wrap items-center justify-center h-12 border-t border-border/50 gap-1 lg:gap-2 px-2 overflow-hidden bg-muted/5">
          {currentTabs.map((tab) => {
            const Icon = tab.icon;
            const active = isActive(tab.path);
            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] font-bold transition-all whitespace-nowrap ${
                  active 
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105 ring-2 ring-primary/20' 
                    : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Menu (Optimized) */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b shadow-2xl animate-in slide-in-from-top duration-300 z-[60]">
          <div className="flex flex-col p-4 space-y-4">
            {/* Mobile Toggle */}
            <div className="flex items-center bg-muted rounded-2xl p-1.5 border-2 border-border shadow-inner">
              <button
                onClick={() => { switchToParent(); setIsMobileMenuOpen(false); }}
                className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${currentView === 'parent' ? 'bg-primary text-white shadow-xl' : 'text-muted-foreground'}`}
              >
                Parent View
              </button>
              <button
                onClick={() => { switchToChild(); setIsMobileMenuOpen(false); }}
                className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${currentView === 'child' ? 'bg-primary text-white shadow-xl' : 'text-muted-foreground'}`}
              >
                Child View
              </button>
            </div>

            {/* Mobile Child Account Switcher */}
            {currentView === 'child' && children.length > 0 && (
              <div className="space-y-3 bg-primary/5 p-3 rounded-2xl border border-primary/10">
                <label className="text-[10px] font-black text-primary uppercase px-1 tracking-widest">Select Account</label>
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {children.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => { switchToChild(child.id); setIsMobileMenuOpen(false); }}
                      className={`flex items-center gap-3 px-5 py-3 rounded-xl border-2 transition-all font-bold whitespace-nowrap ${
                        activeChildId === child.id 
                          ? 'bg-primary border-primary text-white shadow-md' 
                          : 'bg-background border-border text-muted-foreground'
                      }`}
                    >
                      <Avatar className="h-5 w-5 shadow-sm border border-white/20">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${child.name}`} />
                      </Avatar>
                      {child.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-3 pb-4">
              {currentTabs.map((tab) => {
                const Icon = tab.icon;
                const active = isActive(tab.path);
                return (
                  <button
                    key={tab.id}
                    onClick={() => { navigate(tab.path); setIsMobileMenuOpen(false); }}
                    className={`flex items-center justify-center flex-col gap-2 p-4 rounded-2xl border-2 transition-all font-black text-[12px] shadow-sm ${
                      active 
                      ? 'bg-primary/10 border-primary text-primary shadow-inner scale-95' 
                      : 'bg-background border-border text-muted-foreground'
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-1" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
