import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  Heart,
  Gift,
  BookOpen,
  Gamepad2,
  Smartphone,
  CreditCard,
  Wallet,
  Calculator,
  Award,
  Zap,
  Lock,
  Globe,
  MessageCircle,
  Calendar,
  DollarSign,
  PieChart,
  BarChart3,
  Sparkles,
  Rocket,
  Brain,
  HandHeart
} from "lucide-react";

const Index = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // If user is already authenticated, redirect to dashboard
    if (user && !loading) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Don't render the landing page if user is authenticated
  if (user) {
    return null;
  }

  const features = [
    {
      icon: GraduationCap,
      title: "Digital Allowances",
      description: "Set up weekly or monthly allowances for your children with automatic tracking and instant notifications",
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200"
    },
    {
      icon: Target,
      title: "Savings Goals",
      description: "Help children set and achieve financial goals with visual progress tracking and milestone celebrations",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      icon: Shield,
      title: "Parental Controls",
      description: "Monitor and manage your children's financial activities with full oversight and safety features",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: Users,
      title: "Family Management",
      description: "Add multiple children and manage their accounts from one comprehensive dashboard",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      icon: TrendingUp,
      title: "Financial Education",
      description: "Teach money management skills through interactive games and engaging learning experiences",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      icon: Star,
      title: "Achievements",
      description: "Motivate children with rewards, badges, and achievements for developing good financial habits",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200"
    }
  ];

  const realWorldScenarios = [
    {
      icon: Gift,
      title: "Birthday Money Management",
      description: "Help your child decide how to spend birthday money wisely - save for something big or buy small treats?",
      example: "Zainab Fatima saved her birthday money for 3 months to buy the bike she wanted!"
    },
    {
      icon: BookOpen,
      title: "School Supplies Budget",
      description: "Teach budgeting by giving children a set amount for school supplies and letting them make choices",
      example: "Zainab Fatima learned to compare prices and bought quality supplies within her budget."
    },
    {
      icon: Gamepad2,
      title: "Gaming & Entertainment",
      description: "Set limits on gaming purchases and teach the value of saving vs. instant gratification",
      example: "Zainab Fatima saved her allowance for 2 weeks to buy her favorite game instead of asking for money."
    },
    {
      icon: Smartphone,
      title: "Digital Spending Awareness",
      description: "Track app purchases and in-game spending to build awareness of digital money habits",
      example: "Zainab Fatima realized she spent ₹20 on mobile games and decided to save for real toys instead."
    }
  ];

  const ageGroups = [
    {
      age: "11-12 years",
      icon: Heart,
      features: ["Simple allowance tracking", "Basic savings goals", "Colorful visual rewards", "Parent-guided decisions"],
      color: "from-pink-100 to-pink-200",
      textColor: "text-pink-800"
    },
    {
      age: "13-15 years",
      icon: BookOpen,
      features: ["Independent goal setting", "Basic budgeting", "Educational games", "Achievement badges"],
      color: "from-blue-100 to-blue-200",
      textColor: "text-blue-800"
    },
    {
      age: "16-17 years",
      icon: Calculator,
      features: ["Advanced budgeting", "Investment basics", "Real-world scenarios", "Financial planning"],
      color: "from-green-100 to-green-200",
      textColor: "text-green-800"
    }
  ];

  const benefits = [
    "Safe and secure digital wallet for children",
    "Educational approach to money management",
    "Real-time parental oversight and controls",
    "Goal-setting and achievement tracking",
    "Kid-friendly interface with engaging visuals",
    "No real money involved - perfect for learning"
  ];

  const testimonials = [
    {
      name: "Zainab Fatima",
      role: "Mother of 2",
      content: "My 8-year-old daughter now understands the value of money and saves for things she really wants!",
      rating: 5
    },
    {
      name: "Zainab Fatima",
      role: "Father of 3",
      content: "Finally, a way to teach my kids about money without using real cash. They love the achievement system!",
      rating: 5
    },
    {
      name: "Zainab Fatima",
      role: "Single Mom",
      content: "The parental controls give me peace of mind while my son learns financial responsibility.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
              Safelet
            </h1>
            <p className="text-lg text-muted-foreground font-medium">save.spend.learn</p>
          </div>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Teach your children financial responsibility through digital allowances, 
            savings goals, and interactive learning experiences. Make money management fun and educational!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-gradient-to-r from-sky-500 to-blue-500 hover:shadow-xl text-lg px-8 py-6 text-white">
              <Link to="/auth">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6 border-2 border-sky-300 hover:bg-sky-50"
              onClick={() => {
                const featuresSection = document.getElementById('features');
                featuresSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Learn More
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-600" />
              <span>100% Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Family Friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-600" />
              <span>Educational</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-purple-600" />
              <span>Privacy Protected</span>
            </div>
          </div>
        </div>
      </section>

      {/* Real-World Scenarios Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Real-World Money Scenarios
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Help your children navigate common financial situations they'll face in real life
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {realWorldScenarios.map((scenario, index) => {
            const Icon = scenario.icon;
            return (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-2 border-border">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl">
                      <Icon className="w-6 h-6 text-pink-600" />
                    </div>
                    <CardTitle className="text-xl">{scenario.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base mb-4">
                    {scenario.description}
                  </CardDescription>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm text-green-800 font-medium">
                      <Sparkles className="w-4 h-4 inline mr-1" />
                      Success Story: {scenario.example}
                    </p>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Age-Appropriate Learning Section */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-br from-sky-50 to-pink-50 rounded-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Age-Appropriate Financial Learning
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tailored experiences for ages 11–17 to maximize learning effectiveness
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ageGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Card key={index} className={`bg-gradient-to-br ${group.color} border-2 border-border hover:shadow-xl transition-all duration-300`}>
                <CardHeader className="text-center">
                  <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4 bg-white/50 rounded-xl">
                    <Icon className="w-8 h-8 text-sky-600" />
                  </div>
                  <CardTitle className={`text-2xl font-bold ${group.textColor}`}>
                    {group.age}
                  </CardTitle>
                  <div className="space-y-2 mt-4">
                    {group.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need for Financial Education
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive tools to help children learn about money management in a safe, 
            controlled environment.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
  return (
              <Card key={index} className={`hover:shadow-xl transition-all duration-300 group border-2 border-border ${feature.bgColor}`}>
                <CardHeader>
                  <div className="w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Parents Are Saying
          </h2>
          <p className="text-xl text-muted-foreground">
            Real stories from families who've transformed their children's relationship with money
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 border-border hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription className="text-base italic">
                  "{testimonial.content}"
                </CardDescription>
                <div className="mt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* The Smart Way Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-pink-500 via-pink-600 to-pink-700 bg-clip-text text-transparent">
              The Smart Way
            </span>
            <br />
            <span className="text-2xl md:text-3xl text-muted-foreground font-normal">
              to Teach Financial Literacy
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our innovative approach combines technology, education, and real-world scenarios 
            to create meaningful financial learning experiences for children of all ages.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border-2 border-sky-200">
            <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-sky-800 mb-3">Interactive Learning</h3>
            <p className="text-muted-foreground">
              Gamified experiences that make financial concepts engaging and memorable for children.
            </p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-green-800 mb-3">Safe Environment</h3>
            <p className="text-muted-foreground">
              Risk-free learning environment where children can make mistakes and learn without real consequences.
            </p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl border-2 border-pink-200">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-pink-800 mb-3">Family Focused</h3>
            <p className="text-muted-foreground">
              Designed for the whole family with parental controls and collaborative learning features.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Families Worldwide
          </h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of families who are already teaching their children financial responsibility
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-sky-600 mb-2">10K+</div>
            <div className="text-lg text-muted-foreground">Active Families</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">50K+</div>
            <div className="text-lg text-muted-foreground">Goals Achieved</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-pink-600 mb-2">95%</div>
            <div className="text-lg text-muted-foreground">Parent Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">24/7</div>
            <div className="text-lg text-muted-foreground">Support Available</div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How Safelet Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Simple steps to start your family's financial education journey
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-sky-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
              1
            </div>
            <h3 className="text-xl font-bold mb-3">Sign Up</h3>
            <p className="text-muted-foreground">
              Create your family account and add your children's profiles in minutes
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
              2
            </div>
            <h3 className="text-xl font-bold mb-3">Set Goals</h3>
            <p className="text-muted-foreground">
              Help your children set savings goals and track their progress together
            </p>
          </div>
          
      <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
              3
            </div>
            <h3 className="text-xl font-bold mb-3">Learn & Grow</h3>
            <p className="text-muted-foreground">
              Watch your children develop healthy financial habits and celebrate their achievements
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-br from-sky-50 to-pink-50 rounded-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about Safelet
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border-2 border-sky-200">
            <h3 className="text-lg font-bold text-sky-800 mb-2">Is Safelet safe for children?</h3>
            <p className="text-muted-foreground">
              Absolutely! Safelet uses virtual money only - no real financial transactions. 
              All data is encrypted and protected with industry-standard security measures.
            </p>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border-2 border-green-200">
            <h3 className="text-lg font-bold text-green-800 mb-2">What age groups is Safelet designed for?</h3>
            <p className="text-muted-foreground">
              Safelet is designed for children ages 11-17, with age-appropriate features and 
              educational content tailored to different developmental stages.
            </p>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border-2 border-pink-200">
            <h3 className="text-lg font-bold text-pink-800 mb-2">Can I monitor my child's progress?</h3>
            <p className="text-muted-foreground">
              Yes! Parents have full visibility into their children's activities, spending patterns, 
              and goal progress through comprehensive dashboards and reports.
            </p>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border-2 border-purple-200">
            <h3 className="text-lg font-bold text-purple-800 mb-2">Is there a mobile app?</h3>
            <p className="text-muted-foreground">
              Safelet is fully responsive and works perfectly on all devices. 
              We're also developing dedicated mobile apps for iOS and Android.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Safelet?
            </h2>
            <p className="text-xl text-muted-foreground">
              The safest and most educational way to teach children about money
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-lg">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Teaching Financial Responsibility?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of families already using Safelet to educate their children about money.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-sky-500 to-blue-500 hover:shadow-xl text-lg px-8 py-6 text-white">
              <Link to="/auth">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
          
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-600" />
              <span>100% Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Family Friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-600" />
              <span>Educational</span>
            </div>
            <div className="flex items-center gap-2">
              <Rocket className="w-4 h-4 text-purple-600" />
              <span>Easy Setup</span>
            </div>
      </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
