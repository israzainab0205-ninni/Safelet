import { AuthenticatedNavbar } from "@/components/AuthenticatedNavbar";

interface LayoutProps {
  children: React.ReactNode;
  currentView: 'parent' | 'child';
  onViewChange: (view: 'parent' | 'child') => void;
}

const Layout = ({ children, currentView, onViewChange }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
      {/* Navigation - Same design as public pages */}
      <AuthenticatedNavbar 
        currentView={currentView} 
        onViewChange={onViewChange} 
      />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div data-aos="fade-up" data-aos-delay="400">
          {children}
        </div>
      </main>
    </div>
  );
};

export { Layout };