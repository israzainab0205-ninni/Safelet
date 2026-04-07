import { useState, useEffect } from "react";
import { GraduationCap, Target, Plus, Star, Gift, TrendingUp, Sparkles, Award, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { GoalModal } from "./GoalModal";
import { RequestMoneyModal } from "./RequestMoneyModal";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";

export function ChildDashboard() {
  const { user, signOut } = useAuth();
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [isRequestMoneyModalOpen, setIsRequestMoneyModalOpen] = useState(false);
  const [goals, setGoals] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    if (!user) return;

    try {
      // Fetch user profile
      const profileData = mockDataService.getUserById(user.id);

      // Fetch user's goals
      const goalsData = mockDataService.getGoalsByChildId(user.id);

      // Fetch user's transactions
      const allTransactions = mockDataService.getTransactionsByUserId(user.id);
      const transactionsData = allTransactions
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 10);

      setUserProfile(profileData);
      setGoals(goalsData);
      setTransactions(transactionsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast({
        title: "Error Loading Data",
        description: "Please refresh the page to try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateBalance = () => {
    return transactions.reduce((total, transaction) => {
      if (transaction.to_user === user?.id) {
        return total + parseFloat(transaction.amount);
      } else if (transaction.from_user === user?.id) {
        return total - parseFloat(transaction.amount);
      }
      return total;
    }, 45.50); // Starting balance
  };

  const handleRequestMoney = () => {
    setIsRequestMoneyModalOpen(true);
  };

  const handleRequestCreated = () => {
    fetchDashboardData();
  };

  const handleAddToGoal = (goalId: string, amount: number) => {
    toast({
      title: "Added to Goal!",
      description: `₹${amount.toFixed(2)} has been added to your savings goal.`,
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const currentBalance = calculateBalance();
  const weeklyAllowance = 10;
  const nextAllowanceDate = "Friday";
  const savingsLevel = 3;
  const totalSaved = goals.reduce((sum, goal) => sum + parseFloat(goal.saved_amount || 0), 0);

  const recentTransactions = [
    { id: 1, type: "allowance", amount: 10, description: "Weekly allowance", date: "Today", icon: "💰" },
    { id: 2, type: "goal", amount: -15, description: "Added to savings", date: "Yesterday", icon: "🎯" },
    { id: 3, type: "reward", amount: 5, description: "Good grades bonus", date: "3 days ago", icon: "⭐" },
    { id: 4, type: "chore", amount: 3, description: "Cleaned room", date: "4 days ago", icon: "🏠" },
  ];

  const achievements = [
    { id: 1, title: "First Saver", description: "Created your first savings goal", earned: goals.length > 0, points: 10, icon: "🎯" },
    { id: 2, title: "Goal Getter", description: "Reached 50% of a goal", earned: goals.some(g => (g.saved_amount / g.target_amount) >= 0.5), points: 25, icon: "🏆" },
    { id: 3, title: "Super Saver", description: "Save $100 total", earned: totalSaved >= 100, progress: Math.min((totalSaved / 100) * 100, 100), points: 50, icon: "💎" },
    { id: 4, title: "Streak Master", description: "Save money for 7 days in a row", earned: false, progress: 71, points: 30, icon: "🔥" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      <div 
        className="text-center py-6"
        data-aos="fade-down"
        data-aos-delay="200"
      >
        <h1 className="text-3xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
          Hey there, {userProfile?.name || 'Super Saver'}! 🌟
        </h1>
        <p className="text-muted-foreground">
          Keep up the amazing work on your financial journey!
        </p>
      </div>

      {/* Balance Card */}
      <Card 
        className="bg-gradient-primary text-white shadow-float border-2 border-border relative overflow-hidden"
        data-aos="zoom-in"
        data-aos-delay="300"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-10 -translate-x-10"></div>
        <CardHeader>
          <CardTitle className="flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <Wallet className="h-6 w-6" />
              </div>
              <span>My Balance</span>
            </div>
            <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
              Next: {nextAllowanceDate}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="text-5xl font-bold mb-4">₹{currentBalance.toFixed(2)}</div>
          <div className="flex items-center justify-between text-white/90">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">+₹{weeklyAllowance} weekly</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4" />
              <span className="text-sm">Level {savingsLevel} Saver</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div 
        className="grid grid-cols-2 gap-4"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <Card 
          className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl bg-gradient-card backdrop-blur-sm border-2 border-border ring-1 ring-secondary/10 hover:ring-secondary/20 group"
          onClick={() => setIsGoalModalOpen(true)}
        >
          <CardContent className="flex flex-col items-center justify-center p-6 text-center">
            <div className="rounded-full bg-gradient-secondary p-4 mb-4 shadow-glow group-hover:scale-110 transition-transform">
              <Target className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2 text-lg">New Goal</h3>
            <p className="text-sm text-muted-foreground">Start saving for something special</p>
          </CardContent>
        </Card>
        
        <Card 
          className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl bg-gradient-card backdrop-blur-sm border-2 border-border ring-1 ring-accent/10 hover:ring-accent/20 group"
          onClick={handleRequestMoney}
        >
          <CardContent className="flex flex-col items-center justify-center p-6 text-center">
            <div className="rounded-full bg-gradient-accent p-4 mb-4 shadow-glow group-hover:scale-110 transition-transform">
              <Gift className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2 text-lg">Request Money</h3>
            <p className="text-sm text-muted-foreground">Ask parent for extra funds</p>
          </CardContent>
        </Card>
      </div>

      {/* Savings Goals */}
      <Card 
        className="bg-gradient-card backdrop-blur-sm border-2 border-border shadow-card"
        data-aos="fade-right"
        data-aos-delay="500"
      >
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-accent" />
              <span>My Savings Goals</span>
            </div>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setIsGoalModalOpen(true)}
              className="hover:bg-primary/10"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Goal
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {goals.length > 0 ? (
              goals.map((goal, index) => {
                const progress = (goal.saved_amount / goal.target_amount) * 100;
                const isComplete = progress >= 100;
                
                return (
                  <div 
                    key={goal.id} 
                    className={`p-5 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
                      isComplete 
                        ? 'bg-gradient-success text-white shadow-success border-success/20' 
                        : 'bg-gradient-glass border-white/20 hover:border-primary/30'
                    }`}
                    data-aos="slide-right"
                    data-aos-delay={600 + (index * 100)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <GraduationCap className="h-8 w-8 text-primary" />
                        <div>
                          <h3 className={`font-semibold text-lg ${isComplete ? 'text-white' : 'text-card-foreground'}`}>
                            {goal.goal_name}
                          </h3>
                          <p className={`text-sm ${isComplete ? 'text-white/80' : 'text-muted-foreground'}`}>
                            ₹{goal.saved_amount} / ₹{goal.target_amount}
                          </p>
                        </div>
                      </div>
                      {isComplete && (
                        <Badge className="bg-white/20 text-white border-white/30 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          Complete!
                        </Badge>
                      )}
                    </div>
                    
                    <Progress 
                      value={Math.min(progress, 100)} 
                      className={`h-3 mb-3 ${isComplete ? 'bg-white/20' : ''}`} 
                    />
                    
                    <div className="flex justify-between items-center">
                      <span className={`text-xs font-medium ${isComplete ? 'text-white/80' : 'text-muted-foreground'}`}>
                        {Math.round(progress)}% complete
                      </span>
                      {!isComplete && (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="text-xs hover:bg-primary/10"
                          onClick={() => handleAddToGoal(goal.id, goal.target_amount - goal.saved_amount)}
                        >
                          Add ${(goal.target_amount - goal.saved_amount).toFixed(2)}
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12">
                <Target className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Goals Yet</h3>
                <p className="text-muted-foreground mb-4">Create your first savings goal to get started!</p>
                <Button 
                  onClick={() => setIsGoalModalOpen(true)}
                  className="bg-gradient-primary text-white shadow-glow"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create First Goal
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card 
        className="bg-gradient-card backdrop-blur-sm border-2 border-border shadow-card"
        data-aos="fade-left"
        data-aos-delay="600"
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentTransactions.map((transaction, index) => (
              <div 
                key={transaction.id} 
                className="flex items-center justify-between p-4 rounded-lg bg-gradient-glass border border-white/10 hover:border-primary/20 transition-all duration-300"
                data-aos="slide-left"
                data-aos-delay={700 + (index * 100)}
              >
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{transaction.icon}</div>
                  <div>
                    <p className="font-medium">{transaction.description}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                <span className={`font-bold text-lg ${transaction.amount > 0 ? 'text-success' : 'text-accent'}`}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card 
        className="bg-gradient-card backdrop-blur-sm border-2 border-border shadow-card"
        data-aos="fade-up"
        data-aos-delay="700"
      >
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-warning" />
            <span>Achievements</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {achievements.map((achievement, index) => (
              <div 
                key={achievement.id} 
                className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                  achievement.earned 
                    ? 'bg-gradient-success text-white shadow-success' 
                    : 'bg-gradient-glass border border-white/10 hover:border-primary/20'
                }`}
                data-aos="zoom-in"
                data-aos-delay={800 + (index * 100)}
              >
                <div className="text-3xl">{achievement.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={`font-semibold ${achievement.earned ? 'text-white' : 'text-card-foreground'}`}>
                      {achievement.title}
                    </h4>
                    <Badge variant="outline" className={`text-xs ${achievement.earned ? 'bg-white/20 text-white border-white/30' : 'bg-primary/10 text-primary'}`}>
                      +{achievement.points} pts
                    </Badge>
                  </div>
                  <p className={`text-xs ${achievement.earned ? 'text-white/80' : 'text-muted-foreground'}`}>
                    {achievement.description}
                  </p>
                  {!achievement.earned && achievement.progress && (
                    <Progress value={achievement.progress} className="h-2 mt-2" />
                  )}
                </div>
                {achievement.earned && (
                  <Badge className="bg-white/20 text-white border-white/30 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Earned
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <GoalModal 
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        onGoalCreated={fetchDashboardData}
      />

      <RequestMoneyModal 
        isOpen={isRequestMoneyModalOpen}
        onClose={() => setIsRequestMoneyModalOpen(false)}
        onRequestCreated={handleRequestCreated}
      />
    </div>
  );
}