import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Calendar,
  Filter,
  Download,
  Eye,
  ArrowUpRight,
  ArrowDownLeft,
  GraduationCap,
  Target,
  CreditCard
} from "lucide-react";

export function TransactionHistoryPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [timeRange, setTimeRange] = useState('30');

  useEffect(() => {
    if (user) {
      fetchTransactions();
    }
  }, [user, filter, timeRange]);

  const fetchTransactions = async () => {
    if (!user) return;

    try {
      let allTransactions = mockDataService.getTransactionsByUserId(user.id);

      // Apply time filter
      if (timeRange !== 'all') {
        const days = parseInt(timeRange);
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        allTransactions = allTransactions.filter(t => 
          new Date(t.created_at) >= startDate
        );
      }

      // Sort by date
      allTransactions.sort((a, b) => 
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

      // Apply type filter
      let filteredData = allTransactions;
      if (filter !== 'all') {
        filteredData = filteredData.filter(t => t.type === filter);
      }

      // Add user names to transactions
      const transactionsWithNames = filteredData.map(t => {
        const fromUser = mockDataService.getUserById(t.from_user);
        const toUser = mockDataService.getUserById(t.to_user);
        return {
          ...t,
          from_user: fromUser ? { name: fromUser.name, email: fromUser.email } : null,
          to_user: toUser ? { name: toUser.name, email: toUser.email } : null,
        };
      });

      setTransactions(transactionsWithNames);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      toast({
        title: "Error",
        description: "Failed to load transaction history",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'allowance': return CreditCard;
      case 'peer_transfer': return ArrowUpRight;
      case 'goal_reward': return Target;
      default: return DollarSign;
    }
  };

  const getTransactionColor = (type: string, isIncoming: boolean) => {
    if (isIncoming) {
      switch (type) {
        case 'allowance': return 'text-primary';
        case 'goal_reward': return 'text-success';
        case 'peer_transfer': return 'text-accent';
        default: return 'text-primary';
      }
    } else {
      return 'text-destructive';
    }
  };

  const getTransactionDescription = (transaction: any) => {
    const isIncoming = transaction.to_user.id === user?.id;
    
    if (isIncoming) {
      switch (transaction.type) {
        case 'allowance': return `Allowance from ${transaction.from_user.name}`;
        case 'goal_reward': return `Goal reward from ${transaction.from_user.name}`;
        case 'peer_transfer': return `Transfer from ${transaction.from_user.name}`;
        default: return `Payment from ${transaction.from_user.name}`;
      }
    } else {
      switch (transaction.type) {
        case 'peer_transfer': return `Transfer to ${transaction.to_user.name}`;
        case 'goal_reward': return `Goal reward to ${transaction.to_user.name}`;
        default: return `Payment to ${transaction.to_user.name}`;
      }
    }
  };

  const calculateStats = () => {
    const totalIncome = transactions
      .filter(t => t.to_user.id === user?.id)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = transactions
      .filter(t => t.from_user.id === user?.id)
      .reduce((sum, t) => sum + t.amount, 0);

    const allowanceIncome = transactions
      .filter(t => t.to_user.id === user?.id && t.type === 'allowance')
      .reduce((sum, t) => sum + t.amount, 0);

    const goalRewards = transactions
      .filter(t => t.to_user.id === user?.id && t.type === 'goal_reward')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpense,
      allowanceIncome,
      goalRewards,
      netBalance: totalIncome - totalExpense
    };
  };

  const stats = calculateStats();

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
            Transaction History
          </h1>
          <p className="text-muted-foreground mt-2">
            Track all your financial activities and spending patterns
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Income</p>
                <p className="text-2xl font-bold text-success">₹{stats.totalIncome.toFixed(2)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Expenses</p>
                <p className="text-2xl font-bold text-destructive">₹{stats.totalExpense.toFixed(2)}</p>
              </div>
              <TrendingDown className="w-8 h-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Allowances</p>
                <p className="text-2xl font-bold text-primary">₹{stats.allowanceIncome.toFixed(2)}</p>
              </div>
              <CreditCard className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Net Balance</p>
                <p className={`text-2xl font-bold ${stats.netBalance >= 0 ? 'text-success' : 'text-destructive'}`}>
                  ₹{stats.netBalance.toFixed(2)}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Transactions</CardTitle>
            <div className="flex items-center gap-2">
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-32">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="allowance">Allowances</SelectItem>
                  <SelectItem value="peer_transfer">Transfers</SelectItem>
                  <SelectItem value="goal_reward">Rewards</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <div className="text-center py-12">
              <DollarSign className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Transactions Yet</h3>
              <p className="text-muted-foreground">
                Your transaction history will appear here once you start using the app.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((transaction) => {
                const Icon = getTransactionIcon(transaction.type);
                const isIncoming = transaction.to_user.id === user?.id;
                const colorClass = getTransactionColor(transaction.type, isIncoming);
                
                return (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gradient-card rounded-lg hover:shadow-card transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isIncoming ? 'bg-success/10' : 'bg-destructive/10'
                      }`}>
                        <Icon className={`w-5 h-5 ${colorClass}`} />
                      </div>
                      <div>
                        <p className="font-semibold">{getTransactionDescription(transaction)}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.created_at).toLocaleDateString()} at{' '}
                          {new Date(transaction.created_at).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="text-xs">
                        {transaction.type.replace('_', ' ')}
                      </Badge>
                      <div className="text-right">
                        <p className={`font-bold text-lg ${colorClass}`}>
                          {isIncoming ? '+' : '-'}₹{transaction.amount}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
