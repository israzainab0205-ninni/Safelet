import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoalCreated: () => void;
  goal?: {
    id: string;
    goal_name: string;
    target_amount: number;
    saved_amount: number;
  } | null;
}

export const GoalModal = ({ isOpen, onClose, onGoalCreated, goal }: GoalModalProps) => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    goalName: goal?.goal_name || "",
    targetAmount: goal?.target_amount?.toString() || "",
    description: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!user) {
        throw new Error("User not found");
      }

      if (goal) {
        // Update existing goal
        mockDataService.updateGoal(goal.id, {
          goal_name: formData.goalName,
          target_amount: parseFloat(formData.targetAmount)
        });

        toast({
          title: "Goal Updated!",
          description: `${formData.goalName} goal has been updated.`,
        });
      } else {
        // Create new goal
        mockDataService.addGoal({
          child_id: user.id,
          goal_name: formData.goalName,
          target_amount: parseFloat(formData.targetAmount),
        });

        toast({
          title: "Goal Created!",
          description: `Your ${formData.goalName} savings goal has been created.`,
        });
      }

      onGoalCreated();
      onClose();
      setFormData({ goalName: "", targetAmount: "", description: "" });
    } catch (error) {
      console.error('Error with goal:', error);
      toast({
        title: goal ? "Error Updating Goal" : "Error Creating Goal",
        description: "Please try again later.",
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
          <DialogTitle className="text-primary">
            {goal ? "Edit Savings Goal" : "Create New Savings Goal"}
          </DialogTitle>
          <DialogDescription>
            {goal ? "Update your savings goal details." : "Set a new savings goal to help your child learn about financial planning."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="goalName">Goal Name</Label>
            <Input
              id="goalName"
              value={formData.goalName}
              onChange={(e) => setFormData({ ...formData, goalName: e.target.value })}
              placeholder="e.g., New Bike, Video Game, Trip"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetAmount">Target Amount (₹)</Label>
            <Input
              id="targetAmount"
              type="number"
              step="0.01"
              min="1"
              value={formData.targetAmount}
              onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
              placeholder="0.00"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Tell us about your goal..."
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? (goal ? "Updating..." : "Creating...") : (goal ? "Update Goal" : "Create Goal")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};