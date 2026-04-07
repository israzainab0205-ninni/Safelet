import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { AddBalanceModal } from "@/components/AddBalanceModal";
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Palette,
  Moon,
  Sun,
  Save,
  Eye,
  EyeOff,
  DollarSign
} from "lucide-react";

export function SettingsPage() {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isAddBalanceModalOpen, setIsAddBalanceModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [profileData, setProfileData] = useState({
    name: '',
    email: ''
  });
  const [preferences, setPreferences] = useState({
    notifications: true,
    darkMode: false,
    privacyMode: false,
    language: 'en',
    currency: 'USD'
  });

  useEffect(() => {
    if (user) {
      const profile = mockDataService.getUserById(user.id);
      setUserProfile(profile);
      setProfileData({
        name: profile?.name || '',
        email: profile?.email || user.email || ''
      });
    }
  }, [user]);


  const handleSaveProfile = async () => {
    if (!user) return;

    setLoading(true);
    try {
      mockDataService.updateUser(user.id, {
        name: profileData.name
      });

      toast({
        title: "Success!",
        description: "Profile updated successfully"
      });
      
      // Refresh profile
      const updatedProfile = mockDataService.getUserById(user.id);
      setUserProfile(updatedProfile);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update profile",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBalanceAdded = () => {
    if (user) {
      const updatedProfile = mockDataService.getUserById(user.id);
      setUserProfile(updatedProfile);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({
        title: "Signed Out",
        description: "You have been successfully signed out"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive"
      });
    }
  };

  const handlePreferenceChange = (key: string, value: any) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
    // In a real app, you'd save these to localStorage or database
    localStorage.setItem(`preference_${key}`, JSON.stringify(value));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profileData.name}
                onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter your full name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                value={profileData.email}
                disabled
                className="bg-muted"
              />
              <p className="text-xs text-muted-foreground">
                Email cannot be changed. Contact support if needed.
              </p>
            </div>

            {/* Balance Section - Only for Parents */}
            {userProfile?.role === 'parent' && (
              <div className="space-y-2 p-4 bg-gradient-card rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-semibold">Account Balance</Label>
                    <p className="text-2xl font-bold text-primary mt-1">
                      ₹{parseFloat(userProfile?.balance || '0').toFixed(2)}
                    </p>
                  </div>
                  <Button
                    type="button"
                    onClick={() => setIsAddBalanceModalOpen(true)}
                    className="bg-gradient-primary hover:shadow-glow"
                  >
                    <DollarSign className="w-4 h-4 mr-2" />
                    Add Balance
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Add money to your account to approve requests and manage allowances.
                </p>
              </div>
            )}
            
            <Button 
              onClick={handleSaveProfile}
              disabled={loading}
              className="w-full bg-gradient-primary hover:shadow-glow"
            >
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Notifications */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Receive notifications about allowances and goals
                </p>
              </div>
              <Switch
                checked={preferences.notifications}
                onCheckedChange={(checked) => handlePreferenceChange('notifications', checked)}
              />
            </div>

            {/* Dark Mode */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2">
                  {preferences.darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  Dark Mode
                </Label>
                <p className="text-sm text-muted-foreground">
                  Switch between light and dark themes
                </p>
              </div>
              <Switch
                checked={preferences.darkMode}
                onCheckedChange={(checked) => handlePreferenceChange('darkMode', checked)}
              />
            </div>

            {/* Privacy Mode */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2">
                  {preferences.privacyMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  Privacy Mode
                </Label>
                <p className="text-sm text-muted-foreground">
                  Hide sensitive financial information
                </p>
              </div>
              <Switch
                checked={preferences.privacyMode}
                onCheckedChange={(checked) => handlePreferenceChange('privacyMode', checked)}
              />
            </div>

            {/* Language */}
            <div className="space-y-2">
              <Label>Language</Label>
              <Select 
                value={preferences.language} 
                onValueChange={(value) => handlePreferenceChange('language', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Currency */}
            <div className="space-y-2">
              <Label>Currency</Label>
              <Select 
                value={preferences.currency} 
                onValueChange={(value) => handlePreferenceChange('currency', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="EUR">EUR (€)</SelectItem>
                  <SelectItem value="GBP">GBP (£)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gradient-card rounded-lg">
              <h4 className="font-semibold mb-2">Account Security</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Your account is secured with Supabase authentication
              </p>
              <div className="flex items-center gap-2">
                <Badge className="bg-gradient-success text-white">
                  <Shield className="w-3 h-3 mr-1" />
                  Secure
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Last login: {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              onClick={handleSignOut}
              className="w-full text-destructive hover:text-destructive"
            >
              Sign Out
            </Button>
          </CardContent>
        </Card>

        {/* About */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-primary" />
              About Safelet
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gradient-card rounded-lg">
              <h4 className="font-semibold mb-2">Version 1.0.0</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Safelet helps children learn financial responsibility through 
                digital allowances, savings goals, and parental oversight.
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Features:</span>
                  <Badge variant="outline">Digital Allowances</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span></span>
                  <Badge variant="outline">Savings Goals</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span></span>
                  <Badge variant="outline">Parental Controls</Badge>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Made with ❤️ for financial education
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <AddBalanceModal 
        isOpen={isAddBalanceModalOpen}
        onClose={() => setIsAddBalanceModalOpen(false)}
        onBalanceAdded={handleBalanceAdded}
      />
    </div>
  );
}
