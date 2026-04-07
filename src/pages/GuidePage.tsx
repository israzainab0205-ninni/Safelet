import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Shield, 
  Target, 
  CreditCard, 
  Wallet, 
  CheckCircle, 
  Calendar,
  Activity,
  Star,
  LineChart,
  PiggyBank,
  History,
  TrendingUp,
  Heart
} from 'lucide-react';

const FeatureItem = ({ icon: Icon, title, description, steps, role, tips }: any) => (
  <Card className="mb-0 overflow-hidden border-2 hover:border-primary/50 transition-colors shadow-sm">
    <CardHeader className="bg-muted/30 pb-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
        <Badge variant={role === 'parent' ? 'default' : 'secondary'}>{role}</Badge>
      </div>
    </CardHeader>
    <CardContent className="pt-4">
      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{description}</p>
      
      <div className="space-y-3">
        <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
          <p className="font-bold text-xs uppercase tracking-wider text-primary mb-2">Step-by-Step Workflow:</p>
          <ul className="space-y-1.5">
            {steps.map((step: string, i: number) => (
              <li key={i} className="text-sm flex gap-2">
                <span className="text-primary font-bold">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {tips && (
          <div className="mt-2 text-xs italic text-muted-foreground bg-secondary/20 p-2 rounded">
            <strong>💡 Pro Tip:</strong> {tips}
          </div>
        )}
      </div>
    </CardContent>
  </Card>
);

export function GuidePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4 tracking-tight">Comprehensive Feature Guide</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Explore the engine under the hood of Safelet. Learn how each feature teaches financial literacy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Parent Role Features */}
        <div className="space-y-8">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-primary border-b-2 border-primary/20 pb-2">
            <Shield className="w-6 h-6" /> Parent's Management Toolkit
          </h2>
          
          <div className="space-y-6">
            <FeatureItem 
              icon={CreditCard}
              role="parent"
              title="Automated Allowances"
              description="Automate virtual pocket money to your children's wallets. A great way to teach them consistent budgeting."
              steps={[
                "Go to the 'Allowances' page from your sidebar.",
                "Select which child should receive the allowance.",
                "Enter amount (e.g., ₹20) and pick frequency (Weekly/Monthly).",
                "Set to 'Active' to start the cycle.",
                "The system handles deposits automatically—no more forgetting!"
              ]}
              tips="You can 'Pause' an allowance anytime if you want to reward or restrict based on real-world behavior."
            />

            <FeatureItem 
              icon={Users}
              role="parent"
              title="Children Management"
              description="The family command center. Create accounts and link children to your parent ID."
              steps={[
                "Visit the 'Children' page.",
                "Use 'Add Child' to create a new profile (email + password).",
                "Once created, the child can log in immediately to their dashboard.",
                "View their current balance and active goal counts at a glance."
              ]}
              tips="Each child gets a unique ID in the database, ensuring their money and goals remain private."
            />

            <FeatureItem 
              icon={LineChart}
              role="parent"
              title="Monthly Insights"
              description="Visual analytics of where money is going. Helps you identify spending trends."
              steps={[
                "Open 'Monthly Insights'.",
                "Review the bar chart for historical spending.",
                "Analyze the category breakdown (Savings vs Purchases).",
                "Use this data to have 'money talks' with your kids about smart choices."
              ]}
            />

            <FeatureItem 
              icon={CheckCircle}
              role="parent"
              title="Approval System"
              description="Virtual guardrails. You decide if a purchase or extra fund request is valid."
              steps={[
                "When a child makes a request, it appears on your dashboard.",
                "Review the item name, description, and urgency (Priority).",
                "Click 'Approve' to instantly deduct from your balance and add to theirs.",
                "Or 'Reject' with feedback to teach them about unnecessary spending."
              ]}
            />

            <FeatureItem 
              icon={Heart}
              role="parent"
              title="Tracking Impact"
              description="Monitor how much your children are setting aside for others. A perfect way to discuss empathy and social causes."
              steps={[
                "Go to the 'Generosity' page.",
                "See which causes your children are currently supporting.",
                "Review the total 'Giving Pot' to see the cumulative family impact.",
                "When the pot is ready, organize a real-world donation to that charity together."
              ]}
              tips="You can match their donations to encourage even more generosity!"
            />
          </div>
        </div>

        {/* Child Role Features */}
        <div className="space-y-8">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-blue-600 border-b-2 border-blue-200 pb-2">
            <Wallet className="w-6 h-6" /> Child's Financial Journey
          </h2>
          
          <div className="space-y-6">
            <FeatureItem 
              icon={Target}
              role="child"
              title="Strategic Savings Goals"
              description="Learn delayed gratification by saving for specific big-ticket items."
              steps={[
                "Navigate to the 'Goals' page.",
                "Click 'New Goal' and name it (e.g., 'New Skateboard').",
                "Input the 'Target Amount' (e.g., ₹500).",
                "Use your allowance or gifts to 'Add Money' to the goal.",
                "Watch the progress bar fill up as you get closer to the target!"
              ]}
              tips="Once a goal reaches 100%, it moves to 'Completed' and often earns you a special badge."
            />

            <FeatureItem 
              icon={PiggyBank}
              role="child"
              title="The Piggy Bank (Savings)"
              description="A separate space to accumulate wealth. Money here is meant to stay and grow."
              steps={[
                "Go to the 'Savings' page.",
                "View your total savings vs your liquid wallet balance.",
                "Check your 'Saving History' to see how your balance grew over time.",
                "Transfer money from your daily wallet to 'Bank' it for the future."
              ]}
              tips="Saving consistently without withdrawing is the key to unlocking the 'Elite Saver' achievements."
            />

            <FeatureItem 
              icon={Activity}
              role="child"
              title="Sending Money Requests"
              description="How to ask your parent for money for things you need or want."
              steps={[
                "Click the 'Request' button on your dashboard.",
                "Describe what it's for (e.g., 'Art Supplies for School').",
                "Select priority—be honest! Is it a 'Need' (High) or a 'Want' (Low)?",
                "Send it and wait for your parent to review it."
              ]}
            />

            <FeatureItem 
              icon={Star}
              role="child"
              title="Achievement System"
              description="Gamified rewards for learning. Collect badges as you develop good habits."
              steps={[
                "Visit the 'Achievements' page to see locked and unlocked badges.",
                "Hover over a badge to see the requirement (e.g., 'Save for 3 goals').",
                "Your badges are proof of your growing financial maturity!",
                "Show them off to your parents to prove you're ready for more responsibility."
              ]}
            />

            <FeatureItem 
              icon={Heart}
              role="child"
              title="The Giving Pot"
              description="Learn that money can be a tool for good. Set aside a portion for those in need."
              steps={[
                "Open the 'Generosity' page.",
                "Pick a cause you care about (e.g., Feeding Future or Animal Rescue).",
                "Enter an amount to transfer from your wallet to the Giving Pot.",
                "Watch your impact progress grow as you reach donation milestones!"
              ]}
              tips="Even ₹1 or ₹2 a week makes a huge difference over time!"
            />
          </div>
        </div>
      </div>

      <div className="mt-16 bg-gradient-to-br from-primary/5 via-blue-50/50 to-primary/5 p-10 border-2 border-border/80 rounded-3xl shadow-lg">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <History className="w-6 h-6 text-primary" /> How the Engine Works
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h4 className="font-bold text-sm text-primary uppercase">Virtual Economy</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Safelet uses a closed-loop virtual currency system. No real money is transferred. Parents act as the "bank" and children learn to manage their portion of the family's allocated digital budget.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-sm text-primary uppercase">Identity & Roles</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Upon login, the app checks if you are a <strong>Parent</strong> or <strong>Child</strong>. The navigation menu (Sidebar) changes automatically to show the tools relevant to your specific journey.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-sm text-primary uppercase">Live Database</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every save, request, and approval is written to <strong>Supabase</strong> immediately. This means that if a parent approves a request on their phone, the child's balance updates instantly on their tablet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
