import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { 
  GraduationCap, 
  Target, 
  Shield, 
  Users, 
  TrendingUp,
  Star,
  ArrowRight,
  CheckCircle,
  Play,
  Sparkles
} from "lucide-react";

export function HeroSection() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const features = [
    {
      icon: Target,
      title: "Goal Setting",
      description: "Teach children to set and achieve financial goals"
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Bank-level security with parental controls"
    },
    {
      icon: Users,
      title: "Family Focused",
      description: "Designed for parents and children together"
    },
    {
      icon: TrendingUp,
      title: "Real Learning",
      description: "Practical money management skills"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Families" },
    { number: "85%", label: "Better Savings" },
    { number: "92%", label: "Parent Satisfaction" },
    { number: "50+", label: "Countries" }
  ];

  if (user) {
    // Authenticated user hero
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="text-center mb-6">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Welcome Back!
            </h1>
            <p className="text-lg text-muted-foreground">Ready to continue your financial journey?</p>
          </div>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your family is making great progress on their financial education journey. 
            Let's see what's happening today!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              onClick={() => navigate("/dashboard")}
              className="bg-gradient-primary hover:shadow-glow text-lg px-8 py-6"
            >
              Go to Dashboard
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate("/savings")}
              className="hover:bg-accent/30 text-lg px-8 py-6"
            >
              View Savings Goals
              <Target className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 bg-gradient-card backdrop-blur-sm border-0 ring-1 ring-primary/10">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Unauthenticated user hero with original design
  return (
    <section className="container mx-auto px-4 py-16" itemScope itemType="https://schema.org/WebApplication">
      <div className="text-center mb-12">
          <div className="text-center mb-6" data-aos="fade-down">
            <h1 className="text-4xl md:text-6xl font-bold text-primary" itemProp="name">
              Safelet - Digital Wallet for Kids
            </h1>
            <p className="text-lg text-muted-foreground" itemProp="slogan">save.spend.learn</p>
          </div>
        
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground" data-aos="fade-up" data-aos-delay="200">
          Teach Your Kids About Money
          <br />
          <span className="text-pink-500">
            The Smart Way
          </span>
        </h2>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto" itemProp="description" data-aos="fade-up" data-aos-delay="400">
          Safelet is the leading digital wallet app for kids that teaches financial responsibility through interactive learning, 
          goal-setting, and safe digital transactions. Build financial confidence 
          from an early age with our family-focused platform designed for children ages 11-17.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12" data-aos="fade-up" data-aos-delay="600">
          <Button 
            size="lg" 
            onClick={() => navigate("/auth")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-lg"
          >
            Start Free Today
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => navigate("/about")}
            className="border-2 border-pink-500 hover:bg-pink-50 text-pink-600 hover:text-pink-700 text-lg px-8 py-6 rounded-lg"
          >
            Learn More
            <Play className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="flex items-center justify-center gap-6 mb-12 text-sm text-muted-foreground" data-aos="fade-up" data-aos-delay="800">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-500" />
            <span>100% Safe & Secure</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            <span>Family-Focused</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500" />
            <span>5-Star Rated</span>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 bg-white dark:bg-card border border-border shadow-sm" data-aos="fade-up" data-aos-delay={1000 + (index * 200)}>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Social Proof */}
        <div className="bg-white dark:bg-card rounded-2xl p-8 border border-border shadow-sm" data-aos="zoom-in" data-aos-delay="1200">
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-sm text-muted-foreground ml-2">4.9/5 from 10,000+ families</span>
          </div>
          
          <blockquote className="text-lg italic text-foreground mb-4 max-w-2xl mx-auto">
            "Safelet has completely transformed how my children understand money. 
            They're now excited about saving and making smart financial decisions!"
          </blockquote>
          
          <div className="flex items-center justify-center gap-4">
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">ZF</span>
            </div>
            <div className="text-left">
              <div className="font-semibold text-foreground">Zainab Fatima</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
