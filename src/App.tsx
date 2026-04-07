import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from 'sonner';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { TooltipProvider } from '@/components/ui/tooltip';
import { useAuth } from '@/hooks/useAuth';
import { Layout } from '@/components/Layout';
import { HeroSection } from '@/components/HeroSection';
import { AboutPage } from '@/pages/AboutPage';
import { AuthPage } from '@/components/AuthPage';
import { ParentDashboard } from '@/components/ParentDashboard';
import { ChildDashboard } from '@/components/ChildDashboard';
import { ChildrenPage } from '@/pages/ChildrenPage';
import { AllowancesPage } from '@/pages/AllowancesPage';
import { GoalsPage } from '@/pages/GoalsPage';
import { SavingsPage } from '@/pages/SavingsPage';
import { AchievementsPage } from '@/pages/AchievementsPage';
import { TransactionHistoryPage } from '@/pages/TransactionHistoryPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { MonthlyInsightsPage } from '@/pages/MonthlyInsightsPage';
import { GivingPage } from '@/pages/GivingPage';
import NotFound from '@/pages/NotFound';
import { GuidePage } from '@/pages/GuidePage';
import { AdminPage } from '@/pages/AdminPage';
import { PublicNavbar } from '@/components/PublicNavbar';
import { AuthenticatedNavbar } from '@/components/AuthenticatedNavbar';
import { AuthTest } from '@/components/AuthTest';
import { DatabaseTest } from '@/components/DatabaseTest';
import { SimpleAuthTest } from '@/components/SimpleAuthTest';
import { ParentValidationTest } from '@/components/ParentValidationTest';
import { ParentEmailTest } from '@/components/ParentEmailTest';

const queryClient = new QueryClient();

function App() {
  const { loading } = useAuth();
  const [currentView, setCurrentView] = useState<'parent' | 'child'>('parent');

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

    return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true
            }}
          >
            <Routes>
              {/* Admin Route - Completely isolated */}
              <Route path="/admin" element={<AdminPage />} />
              
              {/* Test Routes for debugging */}
              <Route path="/test-auth" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10 flex items-center justify-center p-4">
                  <AuthTest />
                </div>
              } />
              <Route path="/test-db" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10 flex items-center justify-center p-4">
                  <DatabaseTest />
                </div>
              } />
              <Route path="/simple-test" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10 flex items-center justify-center p-4">
                  <SimpleAuthTest />
                </div>
              } />
              <Route path="/parent-test" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10 flex items-center justify-center p-4">
                  <ParentValidationTest />
                </div>
              } />
              <Route path="/parent-email-test" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10 flex items-center justify-center p-4">
                  <ParentEmailTest />
                </div>
              } />
              
              {/* All Routes - No authentication required */}
              <Route path="/" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <AuthenticatedNavbar currentView={currentView} onViewChange={setCurrentView} />
                  <HeroSection />
                </div>
              } />
              <Route path="/about" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <AuthenticatedNavbar currentView={currentView} onViewChange={setCurrentView} />
                  <AboutPage />
                </div>
              } />
              <Route path="/guide" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <AuthenticatedNavbar currentView={currentView} onViewChange={setCurrentView} />
                  <GuidePage />
                </div>
              } />
              <Route path="/auth" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <PublicNavbar currentPath="/auth" />
                  <AuthPage />
                </div>
              } />
              <Route path="/dashboard" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <Layout currentView={currentView} onViewChange={setCurrentView}>
                    {currentView === 'parent' ? <ParentDashboard /> : <ChildDashboard />}
                  </Layout>
                </div>
              } />
              <Route path="/children" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <Layout currentView="parent" onViewChange={setCurrentView}>
                    <ChildrenPage />
                  </Layout>
                </div>
              } />
              <Route path="/allowances" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <Layout currentView="parent" onViewChange={setCurrentView}>
                    <AllowancesPage />
                  </Layout>
                </div>
              } />
              <Route path="/goals" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <Layout currentView="child" onViewChange={setCurrentView}>
                    <GoalsPage />
                  </Layout>
                </div>
              } />
              <Route path="/savings" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <Layout currentView={currentView} onViewChange={setCurrentView}>
                    <SavingsPage />
                  </Layout>
                </div>
              } />
              <Route path="/achievements" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <Layout currentView="child" onViewChange={setCurrentView}>
                    <AchievementsPage />
                  </Layout>
                </div>
              } />
              <Route path="/transactions" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <Layout currentView={currentView} onViewChange={setCurrentView}>
                    <TransactionHistoryPage />
                  </Layout>
                </div>
              } />
              <Route path="/settings" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <Layout currentView={currentView} onViewChange={setCurrentView}>
                    <SettingsPage />
                  </Layout>
                </div>
              } />
              <Route path="/insights" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
                  <Layout currentView={currentView} onViewChange={setCurrentView}>
                    <MonthlyInsightsPage />
                  </Layout>
                </div>
              } />
              <Route path="/giving" element={
                <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10 text-foreground">
                  <Layout currentView={currentView} onViewChange={setCurrentView}>
                    <GivingPage />
                  </Layout>
                </div>
              } />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;