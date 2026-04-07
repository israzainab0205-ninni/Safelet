import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { 
  Target, 
  Plus, 
  DollarSign, 
  Calendar,
  Edit,
  Trash2,
  CheckCircle,
  GraduationCap
} from "lucide-react";

export function GoalsPage() {
  const { user } = useAuth();
  const [goals, setGoals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({
    goal_name: '',
    target_amount: '',
    description: ''
  });

  useEffect(() => {
    if (user) {
      fetchGoals();
    }
  }, [user]);

  const fetchGoals = async () => {
    if (!user) return;

    try {
      const goalsData = mockDataService.getGoalsByChildId(user.id)
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

      setGoals(goalsData);
    } catch (error) {
      console.error('Error fetching goals:', error);
      toast({
        title: "Error",
        description: "Failed to load savings goals",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newGoal.goal_name || !newGoal.target_amount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    try {
      if (!user) throw new Error("User not found");

      mockDataService.addGoal({
        child_id: user.id,
        goal_name: newGoal.goal_name,
        target_amount: parseFloat(newGoal.target_amount),
      });

      toast({
        title: "Success!",
        description: "Savings goal created successfully"
      });

      setNewGoal({ goal_name: '', target_amount: '', description: '' });
      setIsCreateModalOpen(false);
      fetchGoals();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create goal",
        variant: "destructive"
      });
    }
  };

  const addToGoal = async (goalId: string, amount: number) => {
    try {
      const goal = goals.find(g => g.id === goalId);
      if (!goal) return;

      const newSavedAmount = goal.saved_amount + amount;
      const newStatus = newSavedAmount >= goal.target_amount ? 'completed' : 'in_progress';

      mockDataService.updateGoal(goalId, { 
        saved_amount: newSavedAmount,
        status: newStatus
      });

      toast({
        title: "Success!",
        description: `Added ₹${amount} to your goal${newStatus === 'completed' ? ' - Goal completed!' : ''}`
      });

      fetchGoals();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update goal",
        variant: "destructive"
      });
    }
  };

  const deleteGoal = async (goalId: string) => {
    try {
      const success = mockDataService.deleteGoal(goalId);
      if (!success) throw new Error("Goal not found");

      toast({
        title: "Success!",
        description: "Goal deleted successfully"
      });

      fetchGoals();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete goal",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            My Savings Goals
          </h1>
          <p className="text-muted-foreground mt-2">
            Set and track your savings goals to learn about financial planning
          </p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:shadow-glow">
              <Plus className="w-4 h-4 mr-2" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Savings Goal</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateGoal} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="goal_name">Goal Name</Label>
                <Input
                  id="goal_name"
                  value={newGoal.goal_name}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, goal_name: e.target.value }))}
                  placeholder="e.g., New Bike, Video Game"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="target_amount">Target Amount (₹)</Label>
                <Input
                  id="target_amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={newGoal.target_amount}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, target_amount: e.target.value }))}
                  placeholder="Enter target amount"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Why do you want to save for this goal?"
                  rows={3}
                />
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1 bg-gradient-primary">
                  Create Goal
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Goals List */}
      {goals.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <Target className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Goals Yet</h3>
            <p className="text-muted-foreground mb-6">
              Create your first savings goal to start learning about financial planning
            </p>
            <Button 
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-gradient-primary hover:shadow-glow"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {goals.map((goal) => {
            const progress = (goal.saved_amount / goal.target_amount) * 100;
            const isCompleted = goal.status === 'completed';
            
            return (
              <Card key={goal.id} className={`hover:shadow-card transition-all duration-300 ${
                isCompleted ? 'ring-2 ring-success' : ''
              }`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isCompleted ? 'bg-gradient-success' : 'bg-gradient-primary'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : (
                          <Target className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{goal.goal_name}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Created {new Date(goal.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Badge 
                      variant={isCompleted ? 'default' : 'secondary'}
                      className={isCompleted ? 'bg-gradient-success' : 'bg-gradient-secondary'}
                    >
                      {isCompleted ? 'Completed' : 'In Progress'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">Progress</span>
                      <span className="text-muted-foreground">
                        ₹{goal.saved_amount} / ₹{goal.target_amount}
                      </span>
                    </div>
                    <Progress 
                      value={progress} 
                      className="h-2"
                    />
                    <div className="text-right text-sm font-medium text-primary">
                      {progress.toFixed(1)}%
                    </div>
                  </div>

                  {/* Description */}
                  {goal.description && (
                    <div className="p-3 bg-gradient-card rounded-lg">
                      <p className="text-sm text-muted-foreground">{goal.description}</p>
                    </div>
                  )}

                  {/* Quick Add Money */}
                  {!isCompleted && (
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => addToGoal(goal.id, 5)}
                        className="flex-1"
                      >
                        +₹5
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => addToGoal(goal.id, 10)}
                        className="flex-1"
                      >
                        +₹10
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => addToGoal(goal.id, 20)}
                        className="flex-1"
                      >
                        +₹20
                      </Button>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => deleteGoal(goal.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
