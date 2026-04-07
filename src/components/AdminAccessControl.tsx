import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, Lock, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface AdminAccessControlProps {
  children: React.ReactNode;
}

// List of admin emails - you can modify this list
const ADMIN_EMAILS = [
  'admin@safelet.com',
  'zainab@safelet.com',
  'zoha@safelet.com',
  // Add more admin emails here
];

export const AdminAccessControl: React.FC<AdminAccessControlProps> = ({ children }) => {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [adminKey, setAdminKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (user?.email) {
      // Check if user email is in admin list
      const hasAdminAccess = ADMIN_EMAILS.includes(user.email.toLowerCase());
      setIsAdmin(hasAdminAccess);
      
      if (!hasAdminAccess) {
        setShowKeyInput(true);
      }
    } else {
      // If no user is logged in, show admin key input
      setIsAdmin(false);
      setShowKeyInput(true);
    }
  }, [user]);

  const handleAdminKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple admin key check - you can make this more secure
    const validAdminKey = 'safelet-admin-2024';
    
    if (adminKey === validAdminKey) {
      setIsAdmin(true);
      setShowKeyInput(false);
      toast({
        title: "Admin Access Granted",
        description: "You now have access to the admin dashboard.",
      });
    } else {
      toast({
        title: "Invalid Admin Key",
        description: "Please enter the correct admin key.",
        variant: "destructive",
      });
    }
  };

  if (isAdmin === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl">Admin Access Required</CardTitle>
            <CardDescription>
              This area is restricted to administrators only.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {showKeyInput ? (
              <form onSubmit={handleAdminKeySubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="adminKey">Admin Access Key</Label>
                  <Input
                    id="adminKey"
                    type="password"
                    placeholder="Enter admin key"
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    className="text-center"
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Lock className="h-4 w-4 mr-2" />
                  Access Admin Panel
                </Button>
              </form>
            ) : (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Your email ({user?.email}) is not authorized for admin access.
                  Please contact the system administrator.
                </AlertDescription>
              </Alert>
            )}
            
            <div className="text-center">
              <Button 
                variant="outline" 
                onClick={() => window.history.back()}
                className="w-full"
              >
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
};
