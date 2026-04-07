import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AddChildModal } from "@/components/AddChildModal";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";
import { 
  UserPlus, 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Settings,
  Eye,
  GraduationCap,
  Target
} from "lucide-react";

export function ChildrenPage() {
  const { user } = useAuth();
  const [isAddChildModalOpen, setIsAddChildModalOpen] = useState(false);
  const [children, setChildren] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchChildren();
    }
  }, [user]);

  const fetchChildren = async () => {
    if (!user) return;

    try {
      const parentUser = mockDataService.getCurrentUser();
      if (!parentUser) return;

      const childrenData = mockDataService.getChildrenByParentId(parentUser.id);

      // Get allowance data for each child
      const childrenWithAllowances = childrenData.map((child) => {
        const allowanceData = mockDataService.getAllowancesByChildId(child.id);
        const goalData = mockDataService.getGoalsByChildId(child.id)
          .filter(g => g.status === 'in_progress');

        return {
          ...child,
          allowances: allowanceData,
          activeGoals: goalData
        };
      });

      setChildren(childrenWithAllowances);
    } catch (error) {
      console.error('Error fetching children:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChildAdded = () => {
    fetchChildren();
    setIsAddChildModalOpen(false);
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
            My Children
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage your children's accounts and monitor their financial progress
          </p>
        </div>
        <Button 
          onClick={() => setIsAddChildModalOpen(true)}
          className="bg-gradient-primary hover:shadow-glow"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Add Child
        </Button>
      </div>

      {/* Children Grid */}
      {children.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <UserPlus className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Children Added Yet</h3>
            <p className="text-muted-foreground mb-6">
              Add your first child to start managing their financial education
            </p>
            <Button 
              onClick={() => setIsAddChildModalOpen(true)}
              className="bg-gradient-primary hover:shadow-glow"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Your First Child
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {children.map((child) => (
            <Card key={child.id} className="hover:shadow-card transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${child.name}`} />
                      <AvatarFallback className="bg-gradient-primary text-white">
                        {child.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{child.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{child.email}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-gradient-secondary text-white">
                    Active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Allowance Info */}
                <div className="flex items-center justify-between p-3 bg-gradient-card rounded-lg">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">Weekly Allowance</span>
                  </div>
                  <span className="font-bold text-primary">
                    ₹{child.allowances.reduce((sum: number, allowance: any) => 
                      allowance.frequency === 'weekly' ? sum + allowance.amount : sum, 0
                    )}
                  </span>
                </div>

                {/* Active Goals */}
                <div className="flex items-center justify-between p-3 bg-gradient-card rounded-lg">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium">Active Goals</span>
                  </div>
                  <Badge variant="outline" className="text-accent border-accent">
                    {child.activeGoals.length}
                  </Badge>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Settings className="w-4 h-4 mr-1" />
                    Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add Child Modal */}
      <AddChildModal
        isOpen={isAddChildModalOpen}
        onClose={() => setIsAddChildModalOpen(false)}
        onChildAdded={handleChildAdded}
      />
    </div>
  );
}
