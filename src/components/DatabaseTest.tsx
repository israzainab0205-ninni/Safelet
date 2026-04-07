import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const DatabaseTest = () => {
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const testDatabaseConnection = async () => {
    setLoading(true);
    setResult("Testing database connection...\n");
    
    try {
      // Test 1: Check if we can read from users table
      const { data: users, error: usersError } = await supabase
        .from('users')
        .select('*')
        .limit(1);
      
      if (usersError) {
        setResult(prev => prev + `❌ Users table error: ${usersError.message}\n`);
      } else {
        setResult(prev => prev + `✅ Users table accessible. Found ${users?.length || 0} users\n`);
      }

      // Test 2: Check RLS status
      const { data: rlsData, error: rlsError } = await supabase
        .rpc('check_rls_status', { table_name: 'users' });
      
      if (rlsError) {
        setResult(prev => prev + `⚠️ RLS check failed: ${rlsError.message}\n`);
      } else {
        setResult(prev => prev + `✅ RLS check completed\n`);
      }

      // Test 3: Try to insert a test record (will be rolled back)
      const { data: insertData, error: insertError } = await supabase
        .from('users')
        .insert({
          id: 'test-id-123',
          name: 'Test User',
          email: 'test@example.com',
          role: 'parent'
        })
        .select();

      if (insertError) {
        setResult(prev => prev + `❌ Insert test failed: ${insertError.message}\n`);
      } else {
        setResult(prev => prev + `✅ Insert test passed\n`);
        
        // Clean up test record
        await supabase
          .from('users')
          .delete()
          .eq('id', 'test-id-123');
      }

    } catch (error: any) {
      setResult(prev => prev + `❌ General error: ${error.message}\n`);
    } finally {
      setLoading(false);
    }
  };

  const testAuthSignup = async () => {
    setLoading(true);
    setResult("Testing auth signup...\n");
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email: 'test@example.com',
        password: 'testpassword123',
        options: {
          emailRedirectTo: `${window.location.origin}/auth`,
          data: {
            name: 'Test User',
            role: 'parent'
          }
        }
      });

      if (error) {
        setResult(prev => prev + `❌ Auth signup failed: ${error.message}\n`);
      } else {
        setResult(prev => prev + `✅ Auth signup successful: ${data.user?.id}\n`);
        
        // Check if user profile was created
        const { data: profile, error: profileError } = await supabase
          .from('users')
          .select('*')
          .eq('id', data.user?.id)
          .single();

        if (profileError) {
          setResult(prev => prev + `❌ Profile creation failed: ${profileError.message}\n`);
        } else {
          setResult(prev => prev + `✅ Profile created successfully\n`);
        }
      }
    } catch (error: any) {
      setResult(prev => prev + `❌ Auth error: ${error.message}\n`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Database & Auth Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={testDatabaseConnection} disabled={loading}>
            Test Database
          </Button>
          <Button onClick={testAuthSignup} disabled={loading} variant="outline">
            Test Auth Signup
          </Button>
        </div>
        
        <div className="bg-gray-100 p-4 rounded font-mono text-sm whitespace-pre-wrap max-h-96 overflow-y-auto">
          {result || "Click a button to start testing..."}
        </div>
      </CardContent>
    </Card>
  );
};

