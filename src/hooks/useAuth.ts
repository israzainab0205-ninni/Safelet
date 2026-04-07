import { useState, useEffect } from 'react';
import { mockDataService } from '@/services/mockData';

// Fake user type that matches Supabase User structure
interface FakeUser {
  id: string;
  email?: string;
  user_metadata?: {
    name?: string;
    role?: string;
  };
}

export const useAuth = () => {
  const [user, setUser] = useState<FakeUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Function to update user from current user in mock service
  const updateUserFromService = () => {
    const currentUser = mockDataService.getCurrentUser();
    if (!currentUser) {
      // Set the first parent user as current user
      const parentUser = mockDataService.getUsers().find(u => u.role === 'parent');
      if (parentUser) {
        mockDataService.setCurrentUser(parentUser.id);
        return parentUser;
      }
      return null;
    }
    return currentUser;
  };

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      const currentUser = updateUserFromService();
      
      if (currentUser) {
        setUser({
          id: currentUser.id,
          email: currentUser.email,
          user_metadata: {
            name: currentUser.name,
            role: currentUser.role,
          },
        });
      }
      setLoading(false);
    }, 100);

    // Listen for changes to current user (when view switches)
    const interval = setInterval(() => {
      const currentUser = mockDataService.getCurrentUser();
      if (currentUser) {
        setUser({
          id: currentUser.id,
          email: currentUser.email,
          user_metadata: {
            name: currentUser.name,
            role: currentUser.role,
          },
        });
      }
    }, 500); // Check every 500ms for user changes

    return () => clearInterval(interval);
  }, []);

  const signOut = async () => {
    // No-op for mock data
    setUser(null);
    mockDataService.setCurrentUser(null);
  };

  return {
    user,
    session: user ? { user } : null,
    loading,
    signOut,
    isAuthenticated: !!user
  };
};