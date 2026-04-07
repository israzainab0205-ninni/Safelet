import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { mockDataService } from "@/services/mockData";
import { useAuth } from "@/hooks/useAuth";
import { DollarSign } from "lucide-react";

interface AddBalanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBalanceAdded: () => void;
}

export const AddBalanceModal = ({ isOpen, onClose, onBalanceAdded }: AddBalanceModalProps) => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!user) {
        throw new Error("User not found");
      }

      // Validate amount
      const addAmount = parseFloat(amount);
      if (isNaN(addAmount) || addAmount <= 0) {
        throw new Error("Please enter a valid amount greater than 0");
      }

      // Get current balance
      const userProfile = mockDataService.getUserById(user.id);
      if (!userProfile) {
        throw new Error("User profile not found");
      }

      const currentBalance = parseFloat(userProfile.balance || '0');
      const newBalance = currentBalance + addAmount;

      // Update balance
      mockDataService.updateUser(user.id, { balance: newBalance.toString() });

      // Create a transaction record for the deposit
      mockDataService.addTransaction({
        from_user: user.id, // Self-transaction
        to_user: user.id,
        amount: addAmount,
        type: 'allowance', // Using allowance type for balance addition
      });

      toast({
        title: "Balance Added!",
        description: `₹${addAmount.toFixed(2)} has been added to your account. New balance: ₹${newBalance.toFixed(2)}`,
        className: "bg-success/10 border-success",
      });

      onBalanceAdded();
      onClose();
      setAmount("");
    } catch (error: any) {
      console.error('Error adding balance:', error);
      toast({
        title: "Error Adding Balance",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const quickAmounts = [50, 100, 200, 500];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-primary flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Add Balance
          </DialogTitle>
          <DialogDescription>
            Add money to your account to approve requests and manage allowances.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount ($)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              required
            />
          </div>

          {/* Quick Amount Buttons */}
          <div className="space-y-2">
            <Label>Quick Amounts</Label>
            <div className="grid grid-cols-4 gap-2">
              {quickAmounts.map((quickAmount) => (
                <Button
                  key={quickAmount}
                  type="button"
                  variant="outline"
                  onClick={() => setAmount(quickAmount.toString())}
                  className="hover:bg-primary/10"
                >
                  ₹{quickAmount}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1 bg-gradient-primary">
              {isLoading ? "Adding..." : "Add Balance"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};


