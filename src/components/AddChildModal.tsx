import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";

interface AddChildModalProps {
  isOpen: boolean;
  onClose: () => void;
  onChildAdded: () => void;
}

export const AddChildModal = ({ isOpen, onClose, onChildAdded }: AddChildModalProps) => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    allowanceAmount: "",
    allowanceFrequency: "weekly" as "weekly" | "monthly" | "one_time"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Get current parent user
      const parentUser = mockDataService.getCurrentUser();
      if (!parentUser || parentUser.role !== 'parent') {
        throw new Error("You must be a parent to add children.");
      }

      // Check if email already exists
      const existingUser = mockDataService.getUsers().find(u => u.email === formData.email);
      if (existingUser) {
        throw new Error("This email is already registered. Please use a different email.");
      }

      // Create child user
      const newChild = mockDataService.addUser({
        name: formData.name,
        email: formData.email,
        role: 'child',
        parent_id: parentUser.id,
        balance: '0.00',
      });

      // Create allowance if specified
      if (formData.allowanceAmount) {
        mockDataService.addAllowance({
          parent_id: parentUser.id,
          child_id: newChild.id,
          amount: parseFloat(formData.allowanceAmount),
          frequency: formData.allowanceFrequency,
          status: 'active',
        });
      }

      toast({
        title: "Child Added Successfully!",
        description: `${formData.name} has been added to your family.`,
      });

      onChildAdded();
      onClose();
      setFormData({ name: "", email: "", age: "", allowanceAmount: "", allowanceFrequency: "weekly" });
    } catch (error: any) {
      console.error('Error adding child:', error);
      
      let errorMessage = "Please try again later.";
      
      if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Error Adding Child",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-primary">Add New Child</DialogTitle>
          <DialogDescription>
            Create a new child account with their personal information and allowance settings.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter child's name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="child@example.com"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              placeholder="Enter age"
              min="11"
              max="18"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="allowance">Weekly Allowance (Optional)</Label>
            <Input
              id="allowance"
              type="number"
              step="0.01"
              value={formData.allowanceAmount}
              onChange={(e) => setFormData({ ...formData, allowanceAmount: e.target.value })}
              placeholder="0.00"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Allowance Frequency</Label>
            <Select value={formData.allowanceFrequency} onValueChange={(value: "weekly" | "monthly" | "one_time") => setFormData({ ...formData, allowanceFrequency: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="one_time">One Time</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? "Adding..." : "Add Child"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};