import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { validateParentAccount } from "@/utils/parentValidation";

export const ParentValidationTest = () => {
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const testParentValidation = async () => {
    setLoading(true);
    setResult("Testing parent account validation...\n");
    
    try {
      const parentProfile = await validateParentAccount();
      
      setResult(prev => prev + `✅ Parent account validated successfully!\n`);
      setResult(prev => prev + `Parent ID: ${parentProfile.id}\n`);
      setResult(prev => prev + `Parent Name: ${parentProfile.name}\n`);
      setResult(prev => prev + `Parent Email: ${parentProfile.email}\n`);
      setResult(prev => prev + `Parent Role: ${parentProfile.role}\n`);
      
    } catch (error: any) {
      setResult(prev => prev + `❌ Error: ${error.message}\n`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Parent Validation Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={testParentValidation} disabled={loading}>
          {loading ? "Testing..." : "Test Parent Validation"}
        </Button>
        
        <div className="bg-gray-100 p-4 rounded font-mono text-sm whitespace-pre-wrap max-h-96 overflow-y-auto">
          {result || "Click the button to test parent account validation..."}
        </div>
      </CardContent>
    </Card>
  );
};

