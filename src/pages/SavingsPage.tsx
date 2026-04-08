import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { 
  GraduationCap, 
  Target, 
  Plus, 
  DollarSign, 
  Calendar,
  TrendingUp,
  CheckCircle,
  Edit,
  Trash2,
  Star,
  Award,
  GraduationCapIcon
} from "lucide-react";
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from "recharts";

export function SavingsPage() {
  const { user } = useAuth();
  const [goals, setGoals] = useState<any[]>([]);
  const [savingsHistory, setSavingsHistory] = useState<any[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({
    goal_name: '',
    target_amount: '',
    description: '',
    category: 'general'
  });
  const [goalsDistribution, setGoalsDistribution] = useState<{name: string, value: number}[]>([]);

  useEffect(() => {
    if (user) {
      fetchSavingsData();
    }
  }, [user]);

  const fetchSavingsData = async () => {
    if (!user) return;

    try {
      // Check if user is a child (savings page is for children only)
      const userProfileData = mockDataService.getUserById(user.id);
      if (!userProfileData) return;
      
      setUserProfile(userProfileData);

      // If parent tries to access, show message
      if (userProfileData.role === 'parent') {
        toast({
          title: "Savings Page",
          description: "This page is for children. Parents can view their children's goals from the dashboard.",
          variant: "destructive"
        });
        setLoading(false);
        return;
      }

      // Fetch goals
      const goalsData = mockDataService.getGoalsByChildId(user.id)
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

      // Fetch savings history (transactions related to goals)
      const allTransactions = mockDataService.getTransactionsByUserId(user.id);
      const historyData = allTransactions
        .filter(t => t.type === 'goal_reward')
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 20);

      // Setup goals distribution data
      const categoryMap = new Map<string, number>();
      goalsData.forEach(g => {
        if (g.status === 'in_progress') {
          const cat = g.category || 'general';
          categoryMap.set(cat, (categoryMap.get(cat) || 0) + Number(g.target_amount || 0));
        }
      });
      const distData = Array.from(categoryMap.entries()).map(([name, value]) => ({ 
        name: name.charAt(0).toUpperCase() + name.slice(1), 
        value 
      }));

      setGoals(goalsData);
      setSavingsHistory(historyData);
      setGoalsDistribution(distData);
    } catch (error) {
      console.error('Error fetching savings data:', error);
      toast({
        title: "Error",
        description: "Failed to load savings data",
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
      // Remove category if it doesn't exist in database schema
      const insertData: any = {
        child_id: user?.id,
        goal_name: newGoal.goal_name,
        target_amount: parseFloat(newGoal.target_amount),
        saved_amount: 0,
        status: 'in_progress'
      };

      // Only add description if it's not empty
      if (newGoal.description) {
        insertData.description = newGoal.description;
      }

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

      setNewGoal({ goal_name: '', target_amount: '', description: '', category: 'general' });
      setIsCreateModalOpen(false);
      fetchSavingsData();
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
      if (!goal) {
        throw new Error("Goal not found");
      }

      // Get user's current balance
      const currentBalance = parseFloat(userProfile?.balance) || 0;

      // Check if user has enough balance
      if (currentBalance < amount) {
        toast({
          title: "Insufficient Balance",
          description: `You only have ₹${currentBalance.toFixed(2)} available. You need ₹${amount.toFixed(2)}.`,
          variant: "destructive"
        });
        return;
      }

      // Calculate new amounts
      const currentSaved = parseFloat(goal.saved_amount) || 0;
      const targetAmount = parseFloat(goal.target_amount) || 0;
      const newSavedAmount = currentSaved + amount;
      const newBalance = currentBalance - amount;
      const newStatus = newSavedAmount >= targetAmount ? 'completed' : 'in_progress';

      // Update user's balance
      if (!user) throw new Error("User not found");
      mockDataService.updateUser(user.id, { balance: newBalance.toString() });

      // Update goal
      mockDataService.updateGoal(goalId, { 
        saved_amount: newSavedAmount,
        status: newStatus
      });

      // Create transaction record
      mockDataService.addTransaction({
        from_user: user.id,
        to_user: user.id, // Self-transaction for savings goals
        amount: amount,
        type: 'goal_reward'
      });

      // Success!
      toast({
        title: "✅ Money Added to Goal!",
        description: `Added ₹${amount.toFixed(2)} to your goal. New balance: ₹${newBalance.toFixed(2)}${newStatus === 'completed' ? ' 🎉 Goal completed!' : ''}`,
        className: "bg-success/10 border-success"
      });

      // Refresh data to show updated balance
      fetchSavingsData();
    } catch (error: any) {
      console.error("Error adding to goal:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to update goal. Please try again.",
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

      fetchSavingsData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete goal",
        variant: "destructive"
      });
    }
  };

  const calculateTotalSaved = () => {
    return goals.reduce((sum, goal) => sum + (parseFloat(goal.saved_amount) || 0), 0);
  };

  const calculateTotalTarget = () => {
    return goals.reduce((sum, goal) => sum + (parseFloat(goal.target_amount) || 0), 0);
  };

  const getCompletedGoals = () => {
    return goals.filter(goal => goal.status === 'completed').length;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'toys': return Star;
      case 'education': return Award;
      case 'electronics': return GraduationCapIcon;
      default: return Target;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'toys': return 'text-secondary';
      case 'education': return 'text-primary';
      case 'electronics': return 'text-accent';
      default: return 'text-muted-foreground';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const totalSaved = calculateTotalSaved();
  const totalTarget = calculateTotalTarget();
  const completedGoals = getCompletedGoals();
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            My Savings
          </h1>
          <p className="text-muted-foreground mt-2">
            Track your savings goals and build good financial habits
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
                <Label htmlFor="target_amount">Target Amount ($)</Label>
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
                <Label htmlFor="category">Category</Label>
                <Select value={newGoal.category} onValueChange={(value) => 
                  setNewGoal(prev => ({ ...prev, category: value }))
                }>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="toys">Toys & Games</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                  </SelectContent>
                </Select>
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

      {/* Savings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Saved</p>
                <p className="text-2xl font-bold text-success">₹{totalSaved.toFixed(2)}</p>
              </div>
              <GraduationCap className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Goals Completed</p>
                <p className="text-2xl font-bold text-primary">{completedGoals}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <p className="text-2xl font-bold text-accent">{overallProgress.toFixed(1)}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Savings Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total Progress</span>
              <span className="text-sm text-muted-foreground">
                ₹{totalSaved.toFixed(2)} / ₹{totalTarget.toFixed(2)}
              </span>
            </div>
            <Progress value={overallProgress} className="h-3" />
            <div className="text-center text-sm text-muted-foreground">
              {overallProgress.toFixed(1)}% of your total savings goals completed
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals Distribution Pie Chart */}
      {goalsDistribution.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Active Goals Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full flex justify-center h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={goalsDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {goalsDistribution.map((entry, index) => {
                      const COLORS = ['#3b82f6', '#f59e0b', '#22c55e', '#ef4444', '#8b5cf6'];
                      return <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />;
                    })}
                  </Pie>
                  <RechartsTooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Goals List */}
      <Tabs defaultValue="active" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="active">Active Goals</TabsTrigger>
          <TabsTrigger value="completed">Completed Goals</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="space-y-4">
          {goals.filter(goal => goal.status === 'in_progress').length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Target className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Active Goals</h3>
                <p className="text-muted-foreground mb-6">
                  Create your first savings goal to start building good financial habits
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {goals.filter(goal => goal.status === 'in_progress').map((goal) => {
                const progress = (goal.saved_amount / goal.target_amount) * 100;
                const CategoryIcon = getCategoryIcon(goal.category);
                
                return (
                  <Card key={goal.id} className="hover:shadow-card transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                            <CategoryIcon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{goal.goal_name}</CardTitle>
                            <p className="text-sm text-muted-foreground capitalize">
                              {goal.category} • Created {new Date(goal.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-accent border-accent">
                          In Progress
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
                        <Progress value={progress} className="h-2" />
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
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => addToGoal(goal.id, 5)}
                          className="flex-1"
                        >
                          +$5
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => addToGoal(goal.id, 10)}
                          className="flex-1"
                        >
                          +$10
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => addToGoal(goal.id, 20)}
                          className="flex-1"
                        >
                          +$20
                        </Button>
                      </div>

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
        </TabsContent>
        
        <TabsContent value="completed" className="space-y-4">
          {goals.filter(goal => goal.status === 'completed').length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <CheckCircle className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Completed Goals Yet</h3>
                <p className="text-muted-foreground">
                  Complete your first savings goal to see it here!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {goals.filter(goal => goal.status === 'completed').map((goal) => {
                const CategoryIcon = getCategoryIcon(goal.category);
                
                return (
                  <Card key={goal.id} className="hover:shadow-card transition-all duration-300 ring-2 ring-success">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-success rounded-full flex items-center justify-center">
                            <CategoryIcon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{goal.goal_name}</CardTitle>
                            <p className="text-sm text-muted-foreground capitalize">
                              {goal.category} • Completed {new Date(goal.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <Badge className="bg-gradient-success text-white">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Completed
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Achievement */}
                      <div className="p-3 bg-gradient-success/10 rounded-lg text-center">
                        <p className="text-sm font-medium text-success">
                          🎉 Congratulations! You saved ₹{goal.target_amount} for {goal.goal_name}!
                        </p>
                      </div>

                      {/* Description */}
                      {goal.description && (
                        <div className="p-3 bg-gradient-card rounded-lg">
                          <p className="text-sm text-muted-foreground">{goal.description}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
