import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { 
  CreditCard, 
  Plus, 
  DollarSign, 
  Calendar,
  Pause,
  Play,
  Edit,
  Trash2
} from "lucide-react";

export function AllowancesPage() {
  const { user } = useAuth();
  const [allowances, setAllowances] = useState<any[]>([]);
  const [children, setChildren] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newAllowance, setNewAllowance] = useState({
    child_id: '',
    amount: '',
    frequency: 'weekly' as 'weekly' | 'monthly' | 'one_time'
  });

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

    try {
      const parentUser = mockDataService.getCurrentUser();
      if (!parentUser) return;

      // Fetch allowances
      const allowanceData = mockDataService.getAllowancesByParentId(parentUser.id)
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

      // Add child data to allowances
      const allowancesWithChildren = allowanceData.map(allowance => {
        const child = mockDataService.getUserById(allowance.child_id);
        return {
          ...allowance,
          child: child || null
        };
      });

      // Fetch children
      const childrenData = mockDataService.getChildrenByParentId(parentUser.id);

      setAllowances(allowancesWithChildren);
      setChildren(childrenData);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: "Error",
        description: "Failed to load allowances data",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAllowance = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newAllowance.child_id || !newAllowance.amount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    try {
      const parentUser = mockDataService.getCurrentUser();
      if (!parentUser || !user) throw new Error("User not found");

      mockDataService.addAllowance({
        parent_id: parentUser.id,
        child_id: newAllowance.child_id,
        amount: parseFloat(newAllowance.amount),
        frequency: newAllowance.frequency,
        status: 'active',
      });

      toast({
        title: "Success!",
        description: "Allowance created successfully"
      });

      setNewAllowance({ child_id: '', amount: '', frequency: 'weekly' });
      setIsCreateModalOpen(false);
      fetchData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create allowance",
        variant: "destructive"
      });
    }
  };

  const toggleAllowanceStatus = async (allowanceId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'active' ? 'paused' : 'active';
      
      const updated = mockDataService.updateAllowance(allowanceId, { status: newStatus as any });
      if (!updated) throw new Error("Allowance not found");

      toast({
        title: "Success!",
        description: `Allowance ${newStatus === 'active' ? 'activated' : 'paused'}`
      });

      fetchData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update allowance",
        variant: "destructive"
      });
    }
  };

  const deleteAllowance = async (allowanceId: string) => {
    try {
      const success = mockDataService.deleteAllowance(allowanceId);
      if (!success) throw new Error("Allowance not found");

      toast({
        title: "Success!",
        description: "Allowance deleted successfully"
      });

      fetchData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete allowance",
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
            Allowances
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage weekly and monthly allowances for your children
          </p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:shadow-glow">
              <Plus className="w-4 h-4 mr-2" />
              Create Allowance
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Allowance</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateAllowance} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="child">Child</Label>
                <Select value={newAllowance.child_id} onValueChange={(value) => 
                  setNewAllowance(prev => ({ ...prev, child_id: value }))
                }>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a child" />
                  </SelectTrigger>
                  <SelectContent>
                    {children.map((child) => (
                      <SelectItem key={child.id} value={child.id}>
                        {child.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (₹)</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={newAllowance.amount}
                  onChange={(e) => setNewAllowance(prev => ({ ...prev, amount: e.target.value }))}
                  placeholder="Enter amount"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="frequency">Frequency</Label>
                <Select value={newAllowance.frequency} onValueChange={(value: any) => 
                  setNewAllowance(prev => ({ ...prev, frequency: value }))
                }>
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
              
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1 bg-gradient-primary">
                  Create Allowance
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Allowances List */}
      {allowances.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <CreditCard className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Allowances Yet</h3>
            <p className="text-muted-foreground mb-6">
              Create your first allowance to start teaching your children about money management
            </p>
            <Button 
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-gradient-primary hover:shadow-glow"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Allowance
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allowances.map((allowance) => (
            <Card key={allowance.id} className="hover:shadow-card transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${allowance.child.name}`} />
                      <AvatarFallback className="bg-gradient-primary text-white">
                        {allowance.child.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{allowance.child.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {allowance.frequency === 'weekly' ? 'Weekly' : 
                         allowance.frequency === 'monthly' ? 'Monthly' : 'One Time'}
                      </p>
                    </div>
                  </div>
                  <Badge 
                    variant={allowance.status === 'active' ? 'default' : 'secondary'}
                    className={allowance.status === 'active' ? 'bg-gradient-primary' : 'bg-gradient-secondary'}
                  >
                    {allowance.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Amount */}
                <div className="flex items-center justify-between p-3 bg-gradient-card rounded-lg">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">Amount</span>
                  </div>
                  <span className="font-bold text-primary text-lg">
                    ₹{allowance.amount}
                  </span>
                </div>

                {/* Created Date */}
                <div className="flex items-center justify-between p-3 bg-gradient-card rounded-lg">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Created</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {new Date(allowance.created_at).toLocaleDateString()}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => toggleAllowanceStatus(allowance.id, allowance.status)}
                    className="flex-1"
                  >
                    {allowance.status === 'active' ? (
                      <>
                        <Pause className="w-4 h-4 mr-1" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-1" />
                        Resume
                      </>
                    )}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => deleteAllowance(allowance.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
