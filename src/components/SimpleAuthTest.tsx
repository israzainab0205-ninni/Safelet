import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const SimpleAuthTest = () => {
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("testpassword123");
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const testSimpleSignup = async () => {
    setLoading(true);
    setResult("Testing simple signup...\n");
    
    try {
      // Test 1: Try signup without any metadata
      const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password
      });

      if (error) {
        setResult(prev => prev + `❌ Signup failed: ${error.message}\n`);
        setResult(prev => prev + `Error details: ${JSON.stringify(error, null, 2)}\n`);
      } else {
        setResult(prev => prev + `✅ Signup successful!\n`);
        setResult(prev => prev + `User ID: ${data.user?.id}\n`);
        setResult(prev => prev + `Email confirmed: ${data.user?.email_confirmed_at ? 'Yes' : 'No'}\n`);
        
        // Test 2: Check if user profile was created
        const { data: profile, error: profileError } = await supabase
          .from('users')
          .select('*')
          .eq('id', data.user?.id)
          .single();

        if (profileError) {
          setResult(prev => prev + `❌ Profile creation failed: ${profileError.message}\n`);
        } else {
          setResult(prev => prev + `✅ Profile created successfully!\n`);
          setResult(prev => prev + `Profile: ${JSON.stringify(profile, null, 2)}\n`);
        }
      }
    } catch (error: any) {
      setResult(prev => prev + `❌ Unexpected error: ${error.message}\n`);
    } finally {
      setLoading(false);
    }
  };

  const testLogin = async () => {
    setLoading(true);
    setResult("Testing login...\n");
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
      });

      if (error) {
        setResult(prev => prev + `❌ Login failed: ${error.message}\n`);
      } else {
        setResult(prev => prev + `✅ Login successful!\n`);
        setResult(prev => prev + `User: ${data.user?.email}\n`);
      }
    } catch (error: any) {
      setResult(prev => prev + `❌ Login error: ${error.message}\n`);
    } finally {
      setLoading(false);
    }
  };

  const clearResult = () => {
    setResult("");
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Simple Auth Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={testSimpleSignup} disabled={loading}>
            Test Signup
          </Button>
          <Button onClick={testLogin} disabled={loading} variant="outline">
            Test Login
          </Button>
          <Button onClick={clearResult} variant="secondary">
            Clear
          </Button>
        </div>
        
        <div className="bg-gray-100 p-4 rounded font-mono text-sm whitespace-pre-wrap max-h-96 overflow-y-auto">
          {result || "Click 'Test Signup' to start..."}
        </div>
      </CardContent>
    </Card>
  );
};

