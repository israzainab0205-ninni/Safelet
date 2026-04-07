import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Users, 
  DollarSign, 
  Target, 
  TrendingUp, 
  UserCheck, 
  UserX, 
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Shield,
  Eye,
  RefreshCw
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'parent' | 'child';
  created_at: string;
}

interface Allowance {
  id: string;
  parent_id: string;
  child_id: string;
  amount: number;
  frequency: 'weekly' | 'monthly' | 'one_time';
  status: 'active' | 'paused';
  created_at: string;
  parent_name?: string;
  child_name?: string;
}

interface Transaction {
  id: string;
  from_user: string;
  to_user: string;
  amount: number;
  type: 'allowance' | 'peer_transfer' | 'goal_reward';
  created_at: string;
  from_user_name?: string;
  to_user_name?: string;
}

interface SavingsGoal {
  id: string;
  child_id: string;
  goal_name: string;
  target_amount: number;
  saved_amount: number;
  status: 'in_progress' | 'completed';
  created_at: string;
  child_name?: string;
}

interface AdminStats {
  totalUsers: number;
  totalParents: number;
  totalChildren: number;
  totalAllowances: number;
  totalTransactions: number;
  totalSavingsGoals: number;
  totalAmountTransferred: number;
  totalAmountSaved: number;
  activeAllowances: number;
  completedGoals: number;
}

export function AdminPageSimple() {
  const [users, setUsers] = useState<User[]>([]);
  const [allowances, setAllowances] = useState<Allowance[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalParents: 0,
    totalChildren: 0,
    totalAllowances: 0,
    totalTransactions: 0,
    totalSavingsGoals: 0,
    totalAmountTransferred: 0,
    totalAmountSaved: 0,
    activeAllowances: 0,
    completedGoals: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { toast } = useToast();

  const fetchAllData = async () => {
    try {
      setRefreshing(true);
      console.log('🔄 Fetching admin data from Supabase...');
      
      // Test basic connection first
      console.log('🔍 Testing Supabase connection...');
      const { data: testData, error: testError } = await supabase
        .from('users')
        .select('count')
        .limit(1);
      
      console.log('🔍 Test query result:', testData);
      console.log('🔍 Test query error:', testError);

      // Fetch users
      const { data: usersData, error: usersError } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      console.log('👥 Users data:', usersData);
      console.log('❌ Users error:', usersError);

      if (usersError) {
        console.error('❌ Users fetch failed:', usersError);
        // Don't throw error, just log it and continue with empty data
      }

      // Fetch allowances with user names
      const { data: allowancesData, error: allowancesError } = await supabase
        .from('allowances')
        .select(`
          *,
          parent:parent_id(name),
          child:child_id(name)
        `)
        .order('created_at', { ascending: false });

      if (allowancesError) throw allowancesError;

      // Fetch transactions with user names
      const { data: transactionsData, error: transactionsError } = await supabase
        .from('transactions')
        .select(`
          *,
          from_user_name:from_user(name),
          to_user_name:to_user(name)
        `)
        .order('created_at', { ascending: false });

      if (transactionsError) throw transactionsError;

      // Fetch savings goals with user names
      const { data: goalsData, error: goalsError } = await supabase
        .from('savings_goals')
        .select(`
          *,
          child_name:child_id(name)
        `)
        .order('created_at', { ascending: false });

      if (goalsError) throw goalsError;

      // Process data
      const processedAllowances = allowancesData?.map(allowance => ({
        ...allowance,
        parent_name: allowance.parent?.name || 'Unknown',
        child_name: allowance.child?.name || 'Unknown'
      })) || [];

      const processedTransactions = transactionsData?.map(transaction => ({
        ...transaction,
        from_user_name: transaction.from_user_name?.name || 'Unknown',
        to_user_name: transaction.to_user_name?.name || 'Unknown'
      })) || [];

      const processedGoals = goalsData?.map(goal => ({
        ...goal,
        child_name: goal.child_name?.name || 'Unknown'
      })) || [];

      // Calculate stats
      const totalUsers = usersData?.length || 0;
      const totalParents = usersData?.filter(u => u.role === 'parent').length || 0;
      const totalChildren = usersData?.filter(u => u.role === 'child').length || 0;
      const totalAllowances = processedAllowances.length;
      const totalTransactions = processedTransactions.length;
      const totalSavingsGoals = processedGoals.length;
      const totalAmountTransferred = processedTransactions.reduce((sum, t) => sum + t.amount, 0);
      const totalAmountSaved = processedGoals.reduce((sum, g) => sum + g.saved_amount, 0);
      const activeAllowances = processedAllowances.filter(a => a.status === 'active').length;
      const completedGoals = processedGoals.filter(g => g.status === 'completed').length;

      console.log('📊 Final processed data:');
      console.log('Users:', usersData?.length || 0);
      console.log('Allowances:', processedAllowances.length);
      console.log('Transactions:', processedTransactions.length);
      console.log('Goals:', processedGoals.length);

      setUsers(usersData || []);
      setAllowances(processedAllowances);
      setTransactions(processedTransactions);
      setSavingsGoals(processedGoals);
      setStats({
        totalUsers,
        totalParents,
        totalChildren,
        totalAllowances,
        totalTransactions,
        totalSavingsGoals,
        totalAmountTransferred,
        totalAmountSaved,
        activeAllowances,
        completedGoals,
      });

      toast({
        title: "Data Refreshed",
        description: "All admin data has been successfully updated.",
      });

    } catch (error: any) {
      console.error('Error fetching admin data:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to fetch admin data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 sm:h-24 sm:w-24 md:h-32 md:w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-sm sm:text-base text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-3 sm:p-4 md:p-6">
      <div className="container mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1 sm:mt-2">
              Monitor and manage all Safelet platform data
            </p>
          </div>
          <Button 
            onClick={fetchAllData} 
            disabled={refreshing}
            className="bg-primary hover:bg-primary/90 w-full sm:w-auto"
            size="sm"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{refreshing ? 'Refreshing...' : 'Refresh Data'}</span>
            <span className="sm:hidden">{refreshing ? 'Refresh...' : 'Refresh'}</span>
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          <Card className="bg-gradient-to-br from-sky-50 to-blue-50 dark:from-sky-900/20 dark:to-blue-900/20 border-sky-200 dark:border-sky-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-3 sm:px-6">
              <CardTitle className="text-xs sm:text-sm font-medium text-sky-700 dark:text-sky-300 truncate">Total Users</CardTitle>
              <Users className="h-3 w-3 sm:h-4 sm:w-4 text-sky-600 flex-shrink-0" />
            </CardHeader>
            <CardContent className="px-3 sm:px-6 pb-3 sm:pb-6">
              <div className="text-lg sm:text-2xl font-bold text-sky-900 dark:text-sky-100">{stats.totalUsers}</div>
              <p className="text-xs text-sky-600 dark:text-sky-400 truncate">
                {stats.totalParents} parents, {stats.totalChildren} children
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-3 sm:px-6">
              <CardTitle className="text-xs sm:text-sm font-medium text-green-700 dark:text-green-300 truncate">Total Transferred</CardTitle>
              <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 flex-shrink-0" />
            </CardHeader>
            <CardContent className="px-3 sm:px-6 pb-3 sm:pb-6">
              <div className="text-lg sm:text-2xl font-bold text-green-900 dark:text-green-100">
                {formatCurrency(stats.totalAmountTransferred)}
              </div>
              <p className="text-xs text-green-600 dark:text-green-400 truncate">
                {stats.totalTransactions} transactions
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 border-pink-200 dark:border-pink-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-3 sm:px-6">
              <CardTitle className="text-xs sm:text-sm font-medium text-pink-700 dark:text-pink-300 truncate">Total Saved</CardTitle>
              <Target className="h-3 w-3 sm:h-4 sm:w-4 text-pink-600 flex-shrink-0" />
            </CardHeader>
            <CardContent className="px-3 sm:px-6 pb-3 sm:pb-6">
              <div className="text-lg sm:text-2xl font-bold text-pink-900 dark:text-pink-100">
                {formatCurrency(stats.totalAmountSaved)}
              </div>
              <p className="text-xs text-pink-600 dark:text-pink-400 truncate">
                {stats.totalSavingsGoals} goals
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 border-purple-200 dark:border-purple-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-3 sm:px-6">
              <CardTitle className="text-xs sm:text-sm font-medium text-purple-700 dark:text-purple-300 truncate">Active Allowances</CardTitle>
              <Activity className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600 flex-shrink-0" />
            </CardHeader>
            <CardContent className="px-3 sm:px-6 pb-3 sm:pb-6">
              <div className="text-lg sm:text-2xl font-bold text-purple-900 dark:text-purple-100">{stats.activeAllowances}</div>
              <p className="text-xs text-purple-600 dark:text-purple-400 truncate">
                {stats.completedGoals} goals completed
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Data Tables */}
        <Tabs defaultValue="users" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
            <TabsTrigger value="users" className="text-xs sm:text-sm px-2 sm:px-4 py-2">
              <span className="hidden sm:inline">Users</span>
              <span className="sm:hidden">👥</span>
            </TabsTrigger>
            <TabsTrigger value="allowances" className="text-xs sm:text-sm px-2 sm:px-4 py-2">
              <span className="hidden sm:inline">Allowances</span>
              <span className="sm:hidden">💰</span>
            </TabsTrigger>
            <TabsTrigger value="transactions" className="text-xs sm:text-sm px-2 sm:px-4 py-2">
              <span className="hidden sm:inline">Transactions</span>
              <span className="sm:hidden">📈</span>
            </TabsTrigger>
            <TabsTrigger value="goals" className="text-xs sm:text-sm px-2 sm:px-4 py-2">
              <span className="hidden sm:inline">Savings Goals</span>
              <span className="sm:hidden">🎯</span>
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader className="px-3 sm:px-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">All Users ({users.length})</span>
                  <span className="sm:hidden">Users ({users.length})</span>
                </CardTitle>
                <CardDescription className="text-sm">
                  Complete list of registered users on the platform
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 sm:px-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs sm:text-sm">Name</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Email</TableHead>
                        <TableHead className="text-xs sm:text-sm">Role</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden md:table-cell">Joined</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium text-xs sm:text-sm">
                            <div className="flex flex-col">
                              <span className="truncate max-w-[120px] sm:max-w-none">{user.name}</span>
                              <span className="text-xs text-muted-foreground sm:hidden truncate max-w-[120px]">{user.email}</span>
                            </div>
                          </TableCell>
                          <TableCell className="hidden sm:table-cell text-xs sm:text-sm">{user.email}</TableCell>
                          <TableCell>
                            <Badge variant={user.role === 'parent' ? 'default' : 'secondary'} className="text-xs">
                              {user.role === 'parent' ? (
                                <>
                                  <UserCheck className="h-2 w-2 sm:h-3 sm:w-3 mr-1" />
                                  <span className="hidden sm:inline">Parent</span>
                                  <span className="sm:hidden">P</span>
                                </>
                              ) : (
                                <>
                                  <UserX className="h-2 w-2 sm:h-3 sm:w-3 mr-1" />
                                  <span className="hidden sm:inline">Child</span>
                                  <span className="sm:hidden">C</span>
                                </>
                              )}
                            </Badge>
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-xs sm:text-sm">{formatDate(user.created_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Allowances Tab */}
          <TabsContent value="allowances" className="space-y-4">
            <Card>
              <CardHeader className="px-3 sm:px-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <DollarSign className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">All Allowances ({allowances.length})</span>
                  <span className="sm:hidden">Allowances ({allowances.length})</span>
                </CardTitle>
                <CardDescription className="text-sm">
                  Parent-child allowance relationships and amounts
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 sm:px-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs sm:text-sm">Parent</TableHead>
                        <TableHead className="text-xs sm:text-sm">Child</TableHead>
                        <TableHead className="text-xs sm:text-sm">Amount</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Frequency</TableHead>
                        <TableHead className="text-xs sm:text-sm">Status</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden md:table-cell">Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allowances.map((allowance) => (
                        <TableRow key={allowance.id}>
                          <TableCell className="font-medium text-xs sm:text-sm truncate max-w-[100px] sm:max-w-none">
                            {allowance.parent_name}
                          </TableCell>
                          <TableCell className="text-xs sm:text-sm truncate max-w-[100px] sm:max-w-none">
                            {allowance.child_name}
                          </TableCell>
                          <TableCell className="font-mono text-xs sm:text-sm">{formatCurrency(allowance.amount)}</TableCell>
                          <TableCell className="hidden sm:table-cell">
                            <Badge variant="outline" className="text-xs">{allowance.frequency}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={allowance.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                              {allowance.status === 'active' ? 'Active' : 'Paused'}
                            </Badge>
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-xs sm:text-sm">{formatDate(allowance.created_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-4">
            <Card>
              <CardHeader className="px-3 sm:px-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">All Transactions ({transactions.length})</span>
                  <span className="sm:hidden">Transactions ({transactions.length})</span>
                </CardTitle>
                <CardDescription className="text-sm">
                  Complete transaction history across the platform
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 sm:px-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs sm:text-sm">From</TableHead>
                        <TableHead className="text-xs sm:text-sm">To</TableHead>
                        <TableHead className="text-xs sm:text-sm">Amount</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Type</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden md:table-cell">Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-medium text-xs sm:text-sm truncate max-w-[100px] sm:max-w-none">
                            {transaction.from_user_name}
                          </TableCell>
                          <TableCell className="text-xs sm:text-sm truncate max-w-[100px] sm:max-w-none">
                            {transaction.to_user_name}
                          </TableCell>
                          <TableCell className="font-mono text-xs sm:text-sm">{formatCurrency(transaction.amount)}</TableCell>
                          <TableCell className="hidden sm:table-cell">
                            <Badge variant="outline" className="text-xs">{transaction.type.replace('_', ' ')}</Badge>
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-xs sm:text-sm">{formatDate(transaction.created_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Savings Goals Tab */}
          <TabsContent value="goals" className="space-y-4">
            <Card>
              <CardHeader className="px-3 sm:px-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Target className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">All Savings Goals ({savingsGoals.length})</span>
                  <span className="sm:hidden">Goals ({savingsGoals.length})</span>
                </CardTitle>
                <CardDescription className="text-sm">
                  Children's savings goals and progress tracking
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 sm:px-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs sm:text-sm">Child</TableHead>
                        <TableHead className="text-xs sm:text-sm">Goal Name</TableHead>
                        <TableHead className="text-xs sm:text-sm">Target</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Saved</TableHead>
                        <TableHead className="text-xs sm:text-sm">Progress</TableHead>
                        <TableHead className="text-xs sm:text-sm">Status</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden md:table-cell">Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {savingsGoals.map((goal) => {
                        const progress = (goal.saved_amount / goal.target_amount) * 100;
                        return (
                          <TableRow key={goal.id}>
                            <TableCell className="font-medium text-xs sm:text-sm truncate max-w-[100px] sm:max-w-none">
                              {goal.child_name}
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm truncate max-w-[120px] sm:max-w-none">
                              {goal.goal_name}
                            </TableCell>
                            <TableCell className="font-mono text-xs sm:text-sm">{formatCurrency(goal.target_amount)}</TableCell>
                            <TableCell className="hidden sm:table-cell font-mono text-xs sm:text-sm">{formatCurrency(goal.saved_amount)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1 sm:gap-2">
                                <div className="w-12 sm:w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                  <div 
                                    className="bg-primary h-2 rounded-full" 
                                    style={{ width: `${Math.min(progress, 100)}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs sm:text-sm text-muted-foreground">
                                  {Math.round(progress)}%
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant={goal.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                                {goal.status === 'completed' ? 'Done' : 'Active'}
                              </Badge>
                            </TableCell>
                            <TableCell className="hidden md:table-cell text-xs sm:text-sm">{formatDate(goal.created_at)}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
