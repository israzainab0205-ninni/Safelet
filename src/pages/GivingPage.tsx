import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Heart, 
  Gift, 
  HandHeart, 
  Users, 
  MessageCircle, 
  ArrowRight,
  Sparkles,
  Globe,
  Award
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { mockDataService } from '@/services/mockData';
import { toast } from '@/hooks/use-toast';

export function GivingPage() {
  const { user } = useAuth();
  const [userProfile, setUserProfile] = useState<any>(null);
  const [charityCauses, setCharityCauses] = useState([
    { id: 1, name: 'Safe Water Project', description: 'Providing clean water to schools.', icon: Globe, color: 'text-blue-500' },
    { id: 2, name: 'Feeding Future', description: 'Healthy meals for children in need.', icon: HandHeart, color: 'text-orange-500' },
    { id: 3, name: 'Animal Rescue', description: 'Help abandoned pets find homes.', icon: Heart, color: 'text-red-500' },
  ]);
  const [giveAmount, setGiveAmount] = useState('');
  const [selectedCause, setSelectedCause] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      const profile = mockDataService.getUserById(user.id);
      setUserProfile(profile);
    }
  }, [user]);

  const handleGive = async () => {
    if (!giveAmount || isNaN(parseFloat(giveAmount)) || parseFloat(giveAmount) <= 0) {
      toast({ title: "Invalid amount", description: "Please enter a valid amount to give.", variant: "destructive" });
      return;
    }

    const amount = parseFloat(giveAmount);
    const balance = parseFloat(userProfile.balance || '0');

    if (amount > balance) {
      toast({ title: "Insufficient funds", description: "You don't have enough money in your wallet.", variant: "destructive" });
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const newBalance = (balance - amount).toFixed(2);
      const newGivingBalance = (parseFloat(userProfile.giving_balance || '0') + amount).toFixed(2);
      
      const updated = mockDataService.updateUser(userProfile.id, {
        balance: newBalance,
        giving_balance: newGivingBalance
      });
      
      setUserProfile(updated);
      setGiveAmount('');
      setLoading(false);
      
      toast({ 
        title: "Generosity Shared!", 
        description: `You've added ₹${amount} to your Giving Pot for ${selectedCause?.name || 'good causes'}!`,
      });
    }, 800);
  };

  const formatCurrency = (amount: string | number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(typeof amount === 'string' ? parseFloat(amount) : amount);
  };

  if (!userProfile) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex p-3 bg-red-100 dark:bg-red-900/30 rounded-full">
          <Heart className="w-8 h-8 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">The Joy of Giving</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Learn how to make a difference. Sharing even a little can change someone's world.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Stats & Balance */}
        <div className="md:col-span-1 space-y-6">
          <Card className="bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 border-red-100">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wider text-red-600">Your Giving Pot</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-2">{formatCurrency(userProfile.giving_balance || '0')}</div>
              <p className="text-sm text-red-700 dark:text-red-400 font-medium">Total impact you've made!</p>
              <Progress value={75} className="h-2 mt-4 bg-red-200" />
              <div className="mt-4 flex items-center justify-between text-xs text-red-600">
                <span>Current Goal: ₹500</span>
                <span>Badge at ₹500</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How it Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">1</div>
                <p className="text-sm text-muted-foreground">Select a cause you care about (Education, Food, Water).</p>
              </div>
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">2</div>
                <p className="text-sm text-muted-foreground">Allocate a small amount from your main wallet balance.</p>
              </div>
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">3</div>
                <p className="text-sm text-muted-foreground">Once your pot is big enough, talk to your parent about real-world donation.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Interaction */}
        <div className="md:col-span-2 space-y-8">
          <Card className="border-2 border-primary/20 shadow-xl">
            <CardHeader className="bg-primary/5">
              <CardTitle className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-primary" />
                Add to your Giving Pot
              </CardTitle>
              <CardDescription>Choose how much you want to set aside from your ₹{userProfile.balance} balance.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {charityCauses.map((cause) => {
                  const Icon = cause.icon;
                  return (
                    <button
                      key={cause.id}
                      onClick={() => setSelectedCause(cause)}
                      className={`p-4 rounded-xl border-2 transition-all text-left space-y-2 ${
                        selectedCause?.id === cause.id 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className={`p-2 rounded-lg w-fit mb-2 ${selectedCause?.id === cause.id ? 'bg-primary/10' : 'bg-muted'}`}>
                        <Icon className={`w-6 h-6 ${cause.color}`} />
                      </div>
                      <h3 className="font-bold text-sm">{cause.name}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">{cause.description}</p>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4 max-w-sm mx-auto">
                <div className="space-y-2">
                  <Label htmlFor="amount">Contribution Amount (₹)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                    <Input 
                      id="amount"
                      type="number" 
                      placeholder="0.00" 
                      className="pl-7"
                      value={giveAmount}
                      onChange={(e) => setGiveAmount(e.target.value)}
                    />
                  </div>
                </div>
                <Button 
                  className="w-full h-12 text-lg bg-gradient-to-r from-red-500 to-pink-600 hover:shadow-glow"
                  disabled={loading || !selectedCause || !giveAmount}
                  onClick={handleGive}
                >
                  {loading ? 'Processing...' : `Give to ${selectedCause ? selectedCause.name : 'Cause'}`}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Impact Stories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="bg-muted/40">
              <CardHeader>
                <Badge variant="outline" className="w-fit mb-2">Why Gift?</Badge>
                <CardTitle className="text-lg">Generosity Habit</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Setting aside even ₹1 from your allowance helps build the habit of empathy. It reminds us that we are part of a larger community.</p>
              </CardContent>
            </Card>
            <Card className="bg-muted/40">
              <CardHeader>
                <Badge variant="outline" className="w-fit mb-2">Did you know?</Badge>
                <CardTitle className="text-lg">Real World Change</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Children who learn to save and give early in life often become more financially successful as adults.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
