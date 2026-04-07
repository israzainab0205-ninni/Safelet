import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";
import { 
  Trophy, 
  Star, 
  Award, 
  Target,
  GraduationCap,
  DollarSign,
  Calendar,
  CheckCircle,
  TrendingUp
} from "lucide-react";

export function AchievementsPage() {
  const { user } = useAuth();
  const [achievements, setAchievements] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalSaved: 0,
    goalsCompleted: 0,
    daysActive: 0,
    totalGoals: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchAchievements();
    }
  }, [user]);

  const fetchAchievements = async () => {
    if (!user) return;

    try {
      // Fetch goals data
      const goalsData = mockDataService.getGoalsByChildId(user.id);

      // Fetch transactions data
      const transactionsData = mockDataService.getTransactionsByUserId(user.id)
        .filter(t => t.to_user === user.id);

      // Calculate stats
      const totalSaved = goalsData.reduce((sum, goal) => sum + goal.saved_amount, 0);
      const goalsCompleted = goalsData.filter(goal => goal.status === 'completed').length;
      const totalGoals = goalsData.length;
      
      // Calculate days active (simplified - using account creation date)
      const userProfile = mockDataService.getUserById(user.id);
      const accountCreated = userProfile ? new Date(userProfile.created_at) : new Date();
      const daysActive = Math.floor((Date.now() - accountCreated.getTime()) / (1000 * 60 * 60 * 24));

      setStats({
        totalSaved,
        goalsCompleted,
        daysActive,
        totalGoals
      });

      // Generate achievements based on stats
      const generatedAchievements = generateAchievements({
        totalSaved,
        goalsCompleted,
        daysActive,
        totalGoals
      });

      setAchievements(generatedAchievements);
    } catch (error) {
      console.error('Error fetching achievements:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateAchievements = (stats: any) => {
    const achievements = [];

    // First Goal Achievement
    if (stats.totalGoals >= 1) {
      achievements.push({
        id: 'first_goal',
        title: 'Goal Setter',
        description: 'Created your first savings goal',
        icon: Target,
        unlocked: true,
        progress: 100,
        category: 'goals'
      });
    }

    // Goal Completion Achievements
    if (stats.goalsCompleted >= 1) {
      achievements.push({
        id: 'first_completion',
        title: 'Goal Crusher',
        description: 'Completed your first savings goal',
        icon: CheckCircle,
        unlocked: true,
        progress: 100,
        category: 'completion'
      });
    }

    if (stats.goalsCompleted >= 3) {
      achievements.push({
        id: 'triple_completion',
        title: 'Triple Threat',
        description: 'Completed 3 savings goals',
        icon: Trophy,
        unlocked: true,
        progress: 100,
        category: 'completion'
      });
    }

    // Savings Achievements
    if (stats.totalSaved >= 50) {
      achievements.push({
        id: 'saver_50',
        title: 'Saver',
        description: 'Saved $50 total',
        icon: GraduationCap,
        unlocked: true,
        progress: 100,
        category: 'savings'
      });
    }

    if (stats.totalSaved >= 100) {
      achievements.push({
        id: 'saver_100',
        title: 'Super Saver',
        description: 'Saved $100 total',
        icon: Star,
        unlocked: true,
        progress: 100,
        category: 'savings'
      });
    }

    if (stats.totalSaved >= 500) {
      achievements.push({
        id: 'saver_500',
        title: 'Savings Master',
        description: 'Saved $500 total',
        icon: Award,
        unlocked: true,
        progress: 100,
        category: 'savings'
      });
    }

    // Activity Achievements
    if (stats.daysActive >= 7) {
      achievements.push({
        id: 'week_active',
        title: 'Week Warrior',
        description: 'Active for 7 days',
        icon: Calendar,
        unlocked: true,
        progress: 100,
        category: 'activity'
      });
    }

    if (stats.daysActive >= 30) {
      achievements.push({
        id: 'month_active',
        title: 'Monthly Master',
        description: 'Active for 30 days',
        icon: TrendingUp,
        unlocked: true,
        progress: 100,
        category: 'activity'
      });
    }

    // Future achievements (locked)
    if (stats.goalsCompleted < 5) {
      achievements.push({
        id: 'five_completions',
        title: 'Goal Master',
        description: 'Complete 5 savings goals',
        icon: Trophy,
        unlocked: false,
        progress: (stats.goalsCompleted / 5) * 100,
        category: 'completion'
      });
    }

    if (stats.totalSaved < 1000) {
      achievements.push({
        id: 'saver_1000',
        title: 'Savings Legend',
        description: 'Save $1000 total',
        icon: Award,
        unlocked: false,
        progress: (stats.totalSaved / 1000) * 100,
        category: 'savings'
      });
    }

    return achievements;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'goals': return 'bg-gradient-primary';
      case 'completion': return 'bg-gradient-success';
      case 'savings': return 'bg-gradient-secondary';
      case 'activity': return 'bg-gradient-accent';
      default: return 'bg-gradient-primary';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'goals': return Target;
      case 'completion': return CheckCircle;
      case 'savings': return GraduationCap;
      case 'activity': return Calendar;
      default: return Star;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const lockedAchievements = achievements.filter(a => !a.unlocked);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          My Achievements
        </h1>
        <p className="text-muted-foreground mt-2">
          Track your financial learning progress and unlock rewards
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center p-4">
          <CardContent className="p-0">
            <DollarSign className="w-8 h-8 mx-auto text-primary mb-2" />
            <div className="text-2xl font-bold text-primary">₹{stats.totalSaved}</div>
            <div className="text-sm text-muted-foreground">Total Saved</div>
          </CardContent>
        </Card>
        
        <Card className="text-center p-4">
          <CardContent className="p-0">
            <Target className="w-8 h-8 mx-auto text-accent mb-2" />
            <div className="text-2xl font-bold text-accent">{stats.goalsCompleted}</div>
            <div className="text-sm text-muted-foreground">Goals Completed</div>
          </CardContent>
        </Card>
        
        <Card className="text-center p-4">
          <CardContent className="p-0">
            <Calendar className="w-8 h-8 mx-auto text-secondary mb-2" />
            <div className="text-2xl font-bold text-secondary">{stats.daysActive}</div>
            <div className="text-sm text-muted-foreground">Days Active</div>
          </CardContent>
        </Card>
        
        <Card className="text-center p-4">
          <CardContent className="p-0">
            <Trophy className="w-8 h-8 mx-auto text-success mb-2" />
            <div className="text-2xl font-bold text-success">{unlockedAchievements.length}</div>
            <div className="text-sm text-muted-foreground">Achievements</div>
          </CardContent>
        </Card>
      </div>

      {/* Unlocked Achievements */}
      {unlockedAchievements.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-success" />
            Unlocked Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {unlockedAchievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <Card key={achievement.id} className="hover:shadow-card transition-all duration-300 ring-2 ring-success">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getCategoryColor(achievement.category)}`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                      <Badge className="bg-gradient-success text-white">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Unlocked
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Locked Achievements */}
      {lockedAchievements.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-muted-foreground" />
            Upcoming Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lockedAchievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <Card key={achievement.id} className="hover:shadow-card transition-all duration-300 opacity-75">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-muted">
                        <Icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-muted-foreground">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                      <Badge variant="outline" className="text-muted-foreground">
                        Locked
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-muted-foreground">{achievement.progress.toFixed(0)}%</span>
                      </div>
                      <Progress value={achievement.progress} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* No achievements message */}
      {achievements.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Trophy className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Start Your Journey</h3>
            <p className="text-muted-foreground mb-6">
              Create your first savings goal to start earning achievements
            </p>
            <Button className="bg-gradient-primary hover:shadow-glow">
              <Target className="w-4 h-4 mr-2" />
              Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
