import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Loader2, GraduationCap } from "lucide-react";
import { validateParentEmailDirect } from "@/utils/parentEmailValidationV3";

export const AuthPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({ 
    email: "", 
    password: "",
    role: "parent" as "parent" | "child"
  });
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "parent" as "parent" | "child",
    parentEmail: "" // For child accounts
  });

  useEffect(() => {
    // Check if user is already logged in
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        window.location.href = "/dashboard";
      }
    };
    checkUser();

    // Handle auth redirects
    const handleAuthRedirect = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (data.session) {
        window.location.href = "/dashboard";
      }
    };
    handleAuthRedirect();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: loginData.email,
        password: loginData.password,
      });

      if (error) throw error;

      // Get user profile to verify role
      const { data: profileData, error: profileError } = await supabase
        .from('users')
        .select('role, name')
        .eq('id', authData.user.id)
        .single();

      if (profileError) throw profileError;

      // Verify the user is logging in with the correct role
      if (profileData.role !== loginData.role) {
        await supabase.auth.signOut();
        throw new Error(`Please login as a ${profileData.role}. This account is registered as a ${profileData.role} account.`);
      }

      toast({
        title: `Welcome back, ${profileData.name}!`,
        description: `You've successfully logged in as a ${profileData.role}.`,
      });

      window.location.href = "/dashboard";
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message || "Please check your credentials and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (signupData.password !== signupData.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match. Please try again.",
        variant: "destructive",
      });
      return;
    }

    if (signupData.password.length < 6) {
      toast({
        title: "Weak Password",
        description: "Password must be at least 6 characters long.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // For child accounts, verify parent email exists
    if (signupData.role === 'child') {
      if (!signupData.parentEmail) {
        toast({
          title: "Parent Email Required",
          description: "Please enter your parent's email address to create a child account.",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }

      const parentValidation = await validateParentEmailDirect(signupData.parentEmail);
      
      if (!parentValidation.isValid) {
        toast({
          title: "Invalid Parent Email",
          description: parentValidation.error || "The parent email you entered is not valid.",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }
    }

    try {
      // First, try signup without metadata to avoid trigger issues
      const { data, error } = await supabase.auth.signUp({
        email: signupData.email,
        password: signupData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth`
        }
      });

      if (error) {
        console.error('Supabase signup error:', error);
        throw error;
      }

      if (data.user) {
        // Get parent ID if this is a child account
        let parentId = null;
        if (signupData.role === 'child' && signupData.parentEmail) {
          // Re-validate parent email to get parent ID
          const parentValidation = await validateParentEmailDirect(signupData.parentEmail);
          if (parentValidation.isValid && parentValidation.parentId) {
            parentId = parentValidation.parentId;
          }
        }

        // Create user profile manually
        const userProfile = {
          id: data.user.id,
          name: signupData.name,
          email: signupData.email,
          role: signupData.role
        };

        // Add parent_id only if it exists and is not null
        if (parentId) {
          userProfile.parent_id = parentId;
        }

        // Try to create profile with error handling
        try {
          const { error: profileError } = await supabase
            .from('users')
            .insert(userProfile);

          if (profileError) {
            console.error('Profile creation error:', profileError);
            // Don't fail the entire signup if profile creation fails
            toast({
              title: "Profile Creation Warning",
              description: "Account created but profile setup incomplete. Please contact support.",
              variant: "destructive",
            });
          }
        } catch (profileErr) {
          console.error('Profile creation exception:', profileErr);
          // Continue with signup even if profile creation fails
        }

        toast({
          title: "Account Created!",
          description: `Your ${signupData.role} account has been created successfully. Please check your email to verify your account.`,
        });

        setSignupData({ 
          name: "", 
          email: "", 
          password: "", 
          confirmPassword: "", 
          role: "parent",
          parentEmail: ""
        });
      }
    } catch (error: any) {
      console.error('Signup error details:', error);
      
      let errorMessage = "Please try again later.";
      
      if (error.message) {
        if (error.message.includes('User already registered')) {
          errorMessage = "This email is already registered. Please try logging in instead.";
        } else if (error.message.includes('Invalid email')) {
          errorMessage = "Please enter a valid email address.";
        } else if (error.message.includes('Password should be at least')) {
          errorMessage = "Password must be at least 6 characters long.";
        } else if (error.message.includes('Signup is disabled')) {
          errorMessage = "Signup is currently disabled. Please contact support.";
        } else {
          errorMessage = error.message;
        }
      }
      
      toast({
        title: "Signup Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/50 to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6" data-aos="fade-up">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="p-3 bg-primary/10 rounded-full">
              <GraduationCap className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Safelet</h1>
          <p className="text-muted-foreground">Teaching financial responsibility, one allowance at a time</p>
        </div>

        <Card className="shadow-2xl border-2 border-border bg-card/80 backdrop-blur">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center text-primary">Welcome</CardTitle>
            <CardDescription className="text-center">
              Sign in to your account or create a new one
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-role">Account Type</Label>
                    <Select 
                      value={loginData.role} 
                      onValueChange={(value: "parent" | "child") => setLoginData({ ...loginData, role: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select account type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="parent">Parent Account</SelectItem>
                        <SelectItem value="child">Child Account</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <Input
                      id="login-password"
                      type="password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Sign In as {loginData.role === 'parent' ? 'Parent' : 'Child'}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup" className="space-y-4">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Full Name</Label>
                    <Input
                      id="signup-name"
                      value={signupData.name}
                      onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      value={signupData.email}
                      onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">I am a...</Label>
                    <Select value={signupData.role} onValueChange={(value: "parent" | "child") => setSignupData({ ...signupData, role: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="parent">Parent/Guardian</SelectItem>
                        <SelectItem value="child">Child</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {signupData.role === 'child' && (
                    <div className="space-y-2">
                      <Label htmlFor="parent-email">Parent Email</Label>
                      <Input
                        id="parent-email"
                        type="email"
                        value={signupData.parentEmail}
                        onChange={(e) => setSignupData({ ...signupData, parentEmail: e.target.value })}
                        placeholder="Enter your parent's email"
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        Your parent must have an account registered first
                      </p>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      value={signupData.password}
                      onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                      placeholder="Create a password"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      value={signupData.confirmPassword}
                      onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                      placeholder="Confirm your password"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create Account
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};