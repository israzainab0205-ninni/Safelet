import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  Users,
  DollarSign,
  Target,
  Activity,
  Shield,
  RefreshCw,
  TrendingUp,
  Calendar,
  CreditCard,
  Search,
  Download,
  FileText,
  AlertCircle,
  CheckCircle,
  XCircle,
  UserPlus,
  Edit,
  Trash2,
  BarChart3,
  PieChart
} from 'lucide-react';
import { mockDataService } from '@/services/mockData';
import { useToast } from '@/hooks/use-toast';

interface AdminStats {
  totalUsers: number;
  totalParents: number;
  totalChildren: number;
  totalAllowances: number;
  totalTransactions: number;
  totalSavingsGoals: number;
  totalRequests: number;
  pendingRequests: number;
  totalAmountTransferred: number;
  totalAmountSaved: number;
  activeAllowances: number;
  completedGoals: number;
}

export function AdminDashboardMock() {
  const [users, setUsers] = useState<any[]>([]);
  const [allowances, setAllowances] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [goals, setGoals] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalParents: 0,
    totalChildren: 0,
    totalAllowances: 0,
    totalTransactions: 0,
    totalSavingsGoals: 0,
    totalRequests: 0,
    pendingRequests: 0,
    totalAmountTransferred: 0,
    totalAmountSaved: 0,
    activeAllowances: 0,
    completedGoals: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  const fetchAllData = async () => {
    try {
      setRefreshing(true);
      
      // Fetch all data from mockDataService
      const allUsers = mockDataService.getUsers();
      const allAllowances = mockDataService.getAllowances();
      const allTransactions = mockDataService.getTransactions();
      const allGoals = mockDataService.getGoals();
      const allRequests = mockDataService.getRequests();

      // Calculate statistics
      const totalUsers = allUsers.length;
      const totalParents = allUsers.filter(u => u.role === 'parent').length;
      const totalChildren = allUsers.filter(u => u.role === 'child').length;
      const totalAllowances = allAllowances.length;
      const totalTransactions = allTransactions.length;
      const totalSavingsGoals = allGoals.length;
      const totalRequests = allRequests.length;
      const pendingRequests = allRequests.filter(r => r.status === 'pending').length;
      const totalAmountTransferred = allTransactions.reduce((sum, t) => sum + t.amount, 0);
      const totalAmountSaved = allGoals.reduce((sum, g) => sum + g.saved_amount, 0);
      const activeAllowances = allAllowances.filter(a => a.status === 'active').length;
      const completedGoals = allGoals.filter(g => g.status === 'completed').length;

      // Enrich data with user names
      const enrichedAllowances = allAllowances.map(allowance => {
        const parent = allUsers.find(u => u.id === allowance.parent_id);
        const child = allUsers.find(u => u.id === allowance.child_id);
        return {
          ...allowance,
          parent_name: parent?.name || 'Unknown',
          child_name: child?.name || 'Unknown'
        };
      });

      const enrichedTransactions = allTransactions.map(transaction => {
        const fromUser = allUsers.find(u => u.id === transaction.from_user);
        const toUser = allUsers.find(u => u.id === transaction.to_user);
        return {
          ...transaction,
          from_user_name: fromUser?.name || 'Unknown',
          to_user_name: toUser?.name || 'Unknown'
        };
      });

      const enrichedGoals = allGoals.map(goal => {
        const child = allUsers.find(u => u.id === goal.child_id);
        return {
          ...goal,
          child_name: child?.name || 'Unknown'
        };
      });

      const enrichedRequests = allRequests.map(request => {
        const parent = allUsers.find(u => u.id === request.parent_id);
        const child = allUsers.find(u => u.id === request.child_id);
        return {
          ...request,
          parent_name: parent?.name || 'Unknown',
          child_name: child?.name || 'Unknown'
        };
      });

      setUsers(allUsers);
      setAllowances(enrichedAllowances);
      setTransactions(enrichedTransactions);
      setGoals(enrichedGoals);
      setRequests(enrichedRequests);
      setStats({
        totalUsers,
        totalParents,
        totalChildren,
        totalAllowances,
        totalTransactions,
        totalSavingsGoals,
        totalRequests,
        pendingRequests,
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
    return `₹${amount.toFixed(2)}`;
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

  const exportData = (type: string) => {
    let data: any = {};
    let filename = '';

    switch (type) {
      case 'users':
        data = users;
        filename = `users-${new Date().toISOString().split('T')[0]}.json`;
        break;
      case 'transactions':
        data = transactions;
        filename = `transactions-${new Date().toISOString().split('T')[0]}.json`;
        break;
      case 'all':
        data = {
          users,
          allowances,
          transactions,
          goals,
          requests,
          stats,
          exported_at: new Date().toISOString()
        };
        filename = `admin-export-${new Date().toISOString().split('T')[0]}.json`;
        break;
      default:
        return;
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Export Successful",
      description: `Data exported as ${filename}`,
    });
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTransactions = transactions.filter(transaction =>
    transaction.from_user_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    transaction.to_user_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    transaction.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="container mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Monitor and manage all Safelet platform data
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => exportData('all')}
              variant="outline"
              size="sm"
            >
              <Download className="w-4 h-4 mr-2" />
              Export All
            </Button>
            <Button
              onClick={fetchAllData}
              disabled={refreshing}
              size="sm"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                {stats.totalParents} parents, {stats.totalChildren} children
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transferred</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.totalAmountTransferred)}</div>
              <p className="text-xs text-muted-foreground">
                {stats.totalTransactions} transactions
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 border-pink-200 dark:border-pink-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Saved</CardTitle>
              <Target className="h-4 w-4 text-pink-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.totalAmountSaved)}</div>
              <p className="text-xs text-muted-foreground">
                {stats.totalSavingsGoals} goals
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
              <AlertCircle className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingRequests}</div>
              <p className="text-xs text-muted-foreground">
                {stats.totalRequests} total requests
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Data Tables */}
        <Tabs defaultValue="users" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="requests">Requests</TabsTrigger>
            <TabsTrigger value="allowances">Allowances</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>All Users ({users.length})</CardTitle>
                    <CardDescription>Complete list of registered users</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search users..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 w-64"
                      />
                    </div>
                    <Button onClick={() => exportData('users')} variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Balance</TableHead>
                        <TableHead>Joined</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge variant={user.role === 'parent' ? 'default' : 'secondary'}>
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatCurrency(parseFloat(user.balance || '0'))}</TableCell>
                          <TableCell>{formatDate(user.created_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Requests Tab */}
          <TabsContent value="requests" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Money Requests ({requests.length})</CardTitle>
                <CardDescription>All money requests from children to parents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Child</TableHead>
                        <TableHead>Parent</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {requests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell className="font-medium">{request.child_name}</TableCell>
                          <TableCell>{request.parent_name}</TableCell>
                          <TableCell>{formatCurrency(request.amount)}</TableCell>
                          <TableCell>{request.description || request.item || 'No description'}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                request.status === 'approved'
                                  ? 'default'
                                  : request.status === 'rejected'
                                  ? 'destructive'
                                  : 'secondary'
                              }
                            >
                              {request.status === 'approved' && <CheckCircle className="w-3 h-3 mr-1" />}
                              {request.status === 'rejected' && <XCircle className="w-3 h-3 mr-1" />}
                              {request.status === 'pending' && <AlertCircle className="w-3 h-3 mr-1" />}
                              {request.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatDate(request.created_at)}</TableCell>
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
              <CardHeader>
                <CardTitle>Allowances ({allowances.length})</CardTitle>
                <CardDescription>Parent-child allowance relationships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Parent</TableHead>
                        <TableHead>Child</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Frequency</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allowances.map((allowance) => (
                        <TableRow key={allowance.id}>
                          <TableCell className="font-medium">{allowance.parent_name}</TableCell>
                          <TableCell>{allowance.child_name}</TableCell>
                          <TableCell>{formatCurrency(allowance.amount)}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{allowance.frequency}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={allowance.status === 'active' ? 'default' : 'secondary'}>
                              {allowance.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatDate(allowance.created_at)}</TableCell>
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
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Transactions ({transactions.length})</CardTitle>
                    <CardDescription>Complete transaction history</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search transactions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 w-64"
                      />
                    </div>
                    <Button onClick={() => exportData('transactions')} variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>From</TableHead>
                        <TableHead>To</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTransactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-medium">{transaction.from_user_name}</TableCell>
                          <TableCell>{transaction.to_user_name}</TableCell>
                          <TableCell>{formatCurrency(transaction.amount)}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{transaction.type.replace('_', ' ')}</Badge>
                          </TableCell>
                          <TableCell>{formatDate(transaction.created_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Goals Tab */}
          <TabsContent value="goals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Savings Goals ({goals.length})</CardTitle>
                <CardDescription>Children's savings goals and progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Child</TableHead>
                        <TableHead>Goal Name</TableHead>
                        <TableHead>Target</TableHead>
                        <TableHead>Saved</TableHead>
                        <TableHead>Progress</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {goals.map((goal) => {
                        const progress = (goal.saved_amount / goal.target_amount) * 100;
                        return (
                          <TableRow key={goal.id}>
                            <TableCell className="font-medium">{goal.child_name}</TableCell>
                            <TableCell>{goal.goal_name}</TableCell>
                            <TableCell>{formatCurrency(goal.target_amount)}</TableCell>
                            <TableCell>{formatCurrency(goal.saved_amount)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Progress value={Math.min(progress, 100)} className="w-20" />
                                <span className="text-sm">{Math.round(progress)}%</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant={goal.status === 'completed' ? 'default' : 'secondary'}>
                                {goal.status === 'completed' ? 'Completed' : 'In Progress'}
                              </Badge>
                            </TableCell>
                            <TableCell>{formatDate(goal.created_at)}</TableCell>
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

