import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "@/hooks/use-toast";
import { AddChildModal } from "./AddChildModal";
import { AddBalanceModal } from "./AddBalanceModal";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";
import { 
  DollarSign, 
  Users, 
  Clock, 
  TrendingUp,
  Eye,
  CheckCircle,
  XCircle,
  Settings,
  Target,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  UserPlus,
  GraduationCap
} from "lucide-react";

export function ParentDashboard() {
  const { user, signOut } = useAuth();
  const [isAddChildModalOpen, setIsAddChildModalOpen] = useState(false);
  const [isAddBalanceModalOpen, setIsAddBalanceModalOpen] = useState(false);
  const [children, setChildren] = useState<any[]>([]);
  const [allowances, setAllowances] = useState<any[]>([]);
  const [goals, setGoals] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [requestStatuses, setRequestStatuses] = useState<Record<string, 'pending' | 'approved' | 'rejected'>>({});
  const [processingRequest, setProcessingRequest] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    if (!user) return;

    try {
      // Fetch parent profile for balance
      const profileData = mockDataService.getUserById(user.id);
      setUserProfile(profileData);

      // Fetch children linked to this parent
      const childrenData = mockDataService.getChildrenByParentId(user.id);

      // Fetch allowances created by this parent
      const allowancesData = mockDataService.getAllowancesByParentId(user.id);

      // Fetch all goals from children
      const allGoals = mockDataService.getGoals();
      const goalsData = allGoals.filter(g => 
        childrenData.some(c => c.id === g.child_id)
      );

      // Fetch recent transactions
      const allTransactions = mockDataService.getTransactionsByUserId(user.id);
      const transactionsData = allTransactions
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 10);

      // Fetch pending requests for this parent
      const requestsData = mockDataService.getRequestsByParentId(user.id, 'pending')
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

      // Map child data to requests
      const requestsWithChildren = requestsData.map(request => {
        const child = mockDataService.getUserById(request.child_id);
        return {
          ...request,
          child: child ? { id: child.id, name: child.name, email: child.email } : null
        };
      });

      setChildren(childrenData);
      setAllowances(allowancesData);
      setGoals(goalsData);
      setTransactions(transactionsData);
      setRequests(requestsWithChildren);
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

  const calculateFamilyBalance = () => {
    return transactions.reduce((total, transaction) => {
      if (transaction.to_user === user?.id) {
        return total + parseFloat(transaction.amount);
      } else if (transaction.from_user === user?.id) {
        return total - parseFloat(transaction.amount);
      }
      return total;
    }, 1500); // Starting balance
  };

  const handleApprove = async (requestId: string) => {
    if (processingRequest) return;
    
    const request = requests.find(r => r.id === requestId);
    if (!request) return;

    setProcessingRequest(requestId);
    const requestAmount = parseFloat(request.amount.toString());

    try {
      // Check if parent has sufficient balance
      const parentBalance = parseFloat(userProfile?.balance || '0');
      if (parentBalance < requestAmount) {
        toast({
          title: "Insufficient Balance",
          description: `You don't have enough balance to approve this request.`,
          variant: "destructive",
        });
        setProcessingRequest(null);
        return;
      }

      // Update request status
      mockDataService.updateRequest(requestId, { status: 'approved' });

      // Process money transfer: deduct from parent, add to child
      const childProfile = mockDataService.getUserById(request.child_id);
      const childBalance = parseFloat(childProfile?.balance || '0');
      const newParentBalance = parentBalance - requestAmount;
      const newChildBalance = childBalance + requestAmount;

      // Update parent balance
      mockDataService.updateUser(user?.id || '', { balance: newParentBalance.toString() });

      // Update child balance
      mockDataService.updateUser(request.child_id, { balance: newChildBalance.toString() });

      // Create transaction record
      mockDataService.addTransaction({
        from_user: user?.id || '',
        to_user: request.child_id,
        amount: requestAmount,
        type: 'peer_transfer',
      });

      // Update UI immediately for instant feedback
      setRequestStatuses(prev => ({ ...prev, [requestId]: 'approved' }));
      
      // Update local state
      setRequests(prev => prev.filter(r => r.id !== requestId));
      setUserProfile(prev => prev ? { ...prev, balance: newParentBalance.toString() } : null);
      
      toast({
        title: "✅ Request Approved!",
        description: `₹${requestAmount.toFixed(2)} has been sent successfully.`,
        className: "bg-success/10 border-success",
      });

      // Refresh data
      fetchDashboardData();

      // Remove from UI after animation (3 seconds to see the green effect)
      setTimeout(() => {
        setRequestStatuses(prev => {
          const updated = { ...prev };
          delete updated[requestId];
          return updated;
        });
      }, 3000);
    } catch (error) {
      console.error('Error approving request:', error);
      toast({
        title: "Error",
        description: "Failed to approve request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setProcessingRequest(null);
    }
  };

  const handleReject = async (requestId: string) => {
    if (processingRequest) return;
    
    const request = requests.find(r => r.id === requestId);
    if (!request) return;

    setProcessingRequest(requestId);

    try {
      // Update request status
      mockDataService.updateRequest(requestId, { status: 'rejected' });

      // Update UI immediately
      setRequestStatuses(prev => ({ ...prev, [requestId]: 'rejected' }));
      
      // Remove from requests list
      setRequests(prev => prev.filter(r => r.id !== requestId));
      
      toast({
        title: "Request Rejected",
        description: `The ${request.type?.toLowerCase() || 'request'} has been rejected.`,
        variant: "destructive",
      });

      // Refresh data
      fetchDashboardData();

      // Remove request after animation (2 seconds)
      setTimeout(() => {
        setRequestStatuses(prev => {
          const updated = { ...prev };
          delete updated[requestId];
          return updated;
        });
      }, 2000);
    } catch (error) {
      console.error('Error rejecting request:', error);
      toast({
        title: "Error",
        description: "Failed to reject request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setProcessingRequest(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const familyBalance = calculateFamilyBalance();
  const activeChildren = children.filter(child => child.role === 'child').length;
  const pendingRequests = 5; // Mock data for now
  const goalsProgress = goals.length > 0 ? Math.round(goals.reduce((sum, goal) => sum + (goal.saved_amount / goal.target_amount * 100), 0) / goals.length) : 0;

  const familyStats = [
    { 
      title: "Family Balance", 
      value: `₹${familyBalance.toFixed(2)}`, 
      change: "+12.5%", 
      icon: DollarSign,
      gradient: "bg-gradient-primary",
      trend: "up"
    },
    { 
      title: "Active Children", 
      value: activeChildren.toString(), 
      change: "All Active", 
      icon: Users,
      gradient: "bg-gradient-secondary",
      trend: "neutral"
    },
    { 
      title: "Pending Requests", 
      value: pendingRequests.toString(), 
      change: "2 New", 
      icon: Clock,
      gradient: "bg-gradient-accent",
      trend: "up"
    },
    { 
      title: "Goals Progress", 
      value: `${goalsProgress}%`, 
      change: "↑ 15%", 
      icon: TrendingUp,
      gradient: "bg-gradient-success",
      trend: "up"
    }
  ];

  // Format time ago from timestamp
  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const created = new Date(timestamp);
    const diffMs = now.getTime() - created.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div 
        className="text-center py-8"
        data-aos="fade-down"
        data-aos-delay="200"
      >
        <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
          Welcome Back, Parent! 👋
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Your family is making great progress on their financial journey. Here's what's happening today.
        </p>
      </div>

      {/* Statistics Grid */}
      <div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        {familyStats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? ArrowUpRight : ArrowDownLeft;
          const isBalanceCard = stat.title === "Family Balance";
          return (
            <Card 
              key={index} 
              className="relative overflow-hidden bg-gradient-card backdrop-blur-sm border-2 border-border shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group ring-1 ring-primary/10 hover:ring-primary/20"
              data-aos="zoom-in"
              data-aos-delay={300 + (index * 100)}
            >
              <div className={`absolute top-0 right-0 w-20 h-20 ${stat.gradient} opacity-5 rounded-bl-full transition-all duration-300 group-hover:opacity-10`} />
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.gradient} shadow-glow`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-2">{stat.value}</div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <TrendIcon className="w-3 h-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">{stat.change}</p>
                  </div>
                  {isBalanceCard && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setIsAddBalanceModalOpen(true)}
                      className="h-7 text-xs hover:bg-primary/10"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Children Overview */}
        <Card 
          className="lg:col-span-2 bg-gradient-card backdrop-blur-sm border-2 border-border shadow-card"
          data-aos="fade-right"
          data-aos-delay="400"
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Children Overview
              </CardTitle>
              <Button 
                size="sm" 
                onClick={() => setIsAddChildModalOpen(true)}
                className="bg-gradient-primary text-white shadow-glow hover:shadow-float transition-all duration-300"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Child
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {children.length > 0 ? (
              children.map((child, index) => (
                <div 
                  key={child.id} 
                  className="flex items-center justify-between p-4 rounded-xl bg-gradient-glass border border-white/10 hover:border-primary/20 transition-all duration-300 hover:scale-[1.02]"
                  data-aos="slide-right"
                  data-aos-delay={500 + (index * 100)}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${child.name}`} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {child.name?.split(' ').map((n: string) => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-white"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{child.name}</h3>
                      <p className="text-sm text-muted-foreground">{child.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-black mb-2">
                      ₹{parseFloat(child.balance || '0').toFixed(2)}
                    </div>
                    <Button variant="outline" size="sm" className="hover:bg-primary/10 transition-colors">
                      <Settings className="w-3 h-3 mr-2" />
                      Manage
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <UserPlus className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Children Added Yet</h3>
                <p className="text-muted-foreground mb-4">Get started by adding your first child to the platform.</p>
                <Button 
                  onClick={() => setIsAddChildModalOpen(true)}
                  className="bg-gradient-primary text-white shadow-glow"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Child
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending Requests */}
        <Card 
          className="bg-gradient-card backdrop-blur-sm border-2 border-border shadow-card"
          data-aos="fade-left"
          data-aos-delay="500"
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" />
              Pending Requests
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {requests.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No pending requests</p>
              </div>
            ) : (
              requests
                .filter(request => !requestStatuses[request.id] || requestStatuses[request.id] === 'approved' || requestStatuses[request.id] === 'rejected')
                .map((request, index) => {
                  const status = requestStatuses[request.id] || 'pending';
                  const isApproved = status === 'approved';
                  const isRejected = status === 'rejected';
                  const childName = request.child?.name || 'Unknown Child';
                  const requestAmount = parseFloat(request.amount || '0');
                  const requestType = request.type || 'Request';
                  const requestDescription = request.description || request.item || 'No description';
                  const requestPriority = request.priority || 'medium';
                  const timeAgo = request.created_at ? formatTimeAgo(request.created_at) : 'Recently';
                  
                  return (
                    <div 
                      key={request.id} 
                      className={`p-3 rounded-lg space-y-3 transition-all duration-500 ${
                        isApproved 
                          ? 'bg-success border-2 border-success shadow-success animate-bounce-in' 
                          : isRejected 
                          ? 'bg-destructive/10 border-2 border-destructive opacity-50' 
                          : 'bg-gradient-glass border border-white/10 hover:border-primary/20'
                      }`}
                      data-aos="slide-left"
                      data-aos-delay={600 + (index * 100)}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-medium text-sm ${isApproved ? 'text-white' : ''}`}>{childName}</span>
                        <div className="flex items-center gap-2">
                          {isApproved && (
                            <Badge className="bg-white text-success border-2 border-white animate-pulse">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Approved
                            </Badge>
                          )}
                          {isRejected && (
                            <Badge variant="destructive" className="animate-pulse">
                              <XCircle className="w-3 h-3 mr-1" />
                              Rejected
                            </Badge>
                          )}
                          {!isApproved && !isRejected && (
                            <>
                              <Badge variant="outline" className="text-xs">
                                {requestType}
                              </Badge>
                              {requestPriority === 'high' && (
                                <div className="w-2 h-2 bg-destructive rounded-full animate-pulse"></div>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                      <p className={`text-sm ${isApproved ? 'text-white/90' : 'text-muted-foreground'}`}>{requestDescription}</p>
                      <div className="flex items-center justify-between">
                        <div>
                          {isApproved ? (
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-white text-lg line-through opacity-70">
                                  ₹${requestAmount.toFixed(2)}
                                </span>
                                <span className="font-bold text-white text-xl">
                                  ✓ Sent
                                </span>
                              </div>
                              <p className="text-xs text-white/80">Transaction completed</p>
                            </div>
                          ) : (
                            <>
                              <span className={`font-semibold text-lg ${isRejected ? 'text-destructive' : 'text-primary'}`}>
                                ₹${requestAmount.toFixed(2)}
                              </span>
                              <p className="text-xs text-muted-foreground">{timeAgo}</p>
                            </>
                          )}
                        </div>
                        {!isApproved && !isRejected && (
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => handleReject(request.id)}
                              className="h-8 w-8 p-0 hover:bg-destructive/10 hover:border-destructive transition-all"
                              disabled={isApproved || isRejected || processingRequest === request.id}
                            >
                              <XCircle className="w-4 h-4 text-destructive" />
                            </Button>
                            <Button 
                              size="sm" 
                              onClick={() => handleApprove(request.id)}
                              className="h-8 w-8 p-0 bg-success hover:bg-success/90 text-white shadow-success transition-all hover:scale-110"
                              disabled={isApproved || isRejected || processingRequest === request.id}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                        {isApproved && (
                          <div className="flex items-center gap-2 text-white">
                            <CheckCircle className="w-6 h-6 animate-bounce" />
                            <span className="text-sm font-semibold">Processed</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
            )}
          </CardContent>
        </Card>
      </div>

      {/* Goals Progress */}
      <Card 
        className="bg-gradient-card backdrop-blur-sm border-2 border-border shadow-card"
        data-aos="fade-up"
        data-aos-delay="600"
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-success" />
            Savings Goals Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          {goals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {goals.map((goal, index) => {
                const progress = (goal.saved_amount / goal.target_amount) * 100;
                const child = children.find(c => c.id === goal.child_id);
                
                return (
                  <div 
                    key={goal.id} 
                    className="p-6 rounded-xl bg-gradient-glass border border-white/10 space-y-4 hover:border-primary/20 transition-all duration-300 hover:scale-105"
                    data-aos="zoom-in"
                    data-aos-delay={700 + (index * 100)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-6 w-6 text-primary" />
                        <span className="font-medium">{child?.name || 'Unknown'}</span>
                      </div>
                      <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                        {Math.round(progress)}%
                      </Badge>
                    </div>
                    <h4 className="font-semibold text-primary text-lg">{goal.goal_name}</h4>
                    <Progress value={Math.min(progress, 100)} className="h-3" />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">₹${goal.saved_amount}</span>
                      <span className="font-semibold">₹${goal.target_amount}</span>
                    </div>
                    <div className="text-center text-xs text-muted-foreground">
                      ₹${(goal.target_amount - goal.saved_amount).toFixed(2)} remaining
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Target className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Active Goals Yet</h3>
              <p className="text-muted-foreground">Your children haven't created any savings goals yet.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <AddChildModal 
        isOpen={isAddChildModalOpen}
        onClose={() => setIsAddChildModalOpen(false)}
        onChildAdded={fetchDashboardData}
      />

      <AddBalanceModal 
        isOpen={isAddBalanceModalOpen}
        onClose={() => setIsAddBalanceModalOpen(false)}
        onBalanceAdded={fetchDashboardData}
      />
    </div>
  );
}