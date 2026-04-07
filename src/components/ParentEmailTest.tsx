import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { validateParentEmail, checkEmailExists } from "@/utils/parentEmailValidation";

export const ParentEmailTest = () => {
  const [email, setEmail] = useState("parent@example.com");
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const testParentEmail = async () => {
    setLoading(true);
    setResult("Testing parent email validation...\n");
    
    try {
      const validation = await validateParentEmail(email);
      
      if (validation.isValid) {
        setResult(prev => prev + `✅ Parent email is valid!\n`);
        setResult(prev => prev + `Parent ID: ${validation.parentId}\n`);
        setResult(prev => prev + `Parent Name: ${validation.parentName}\n`);
        setResult(prev => prev + `Parent Email: ${validation.parentEmail}\n`);
      } else {
        setResult(prev => prev + `❌ Parent email is invalid!\n`);
        setResult(prev => prev + `Error: ${validation.error}\n`);
      }
    } catch (error: any) {
      setResult(prev => prev + `❌ Error: ${error.message}\n`);
    } finally {
      setLoading(false);
    }
  };

  const testEmailExists = async () => {
    setLoading(true);
    setResult("Checking if email exists...\n");
    
    try {
      const check = await checkEmailExists(email);
      
      if (check.exists) {
        setResult(prev => prev + `✅ Email exists!\n`);
        setResult(prev => prev + `Role: ${check.role}\n`);
      } else {
        setResult(prev => prev + `❌ Email does not exist\n`);
        if (check.error) {
          setResult(prev => prev + `Error: ${check.error}\n`);
        }
      }
    } catch (error: any) {
      setResult(prev => prev + `❌ Error: ${error.message}\n`);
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
        <CardTitle>Parent Email Validation Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Parent Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter parent email to test"
          />
        </div>
        
        <div className="flex gap-2">
          <Button onClick={testParentEmail} disabled={loading}>
            Test Parent Validation
          </Button>
          <Button onClick={testEmailExists} disabled={loading} variant="outline">
            Check Email Exists
          </Button>
          <Button onClick={clearResult} variant="secondary">
            Clear
          </Button>
        </div>
        
        <div className="bg-gray-100 p-4 rounded font-mono text-sm whitespace-pre-wrap max-h-96 overflow-y-auto">
          {result || "Enter a parent email and click a button to test..."}
        </div>
      </CardContent>
    </Card>
  );
};

