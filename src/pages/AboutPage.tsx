import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  GraduationCap, 
  Target, 
  Shield, 
  Users, 
  TrendingUp, 
  Star,
  CheckCircle,
  Heart,
  Lightbulb,
  Award,
  Globe,
  Zap,
  BookOpen,
  Smartphone,
  Lock,
  BarChart3,
  MessageCircle,
  Clock,
  DollarSign,
  Gamepad2,
  Gift,
  Calendar,
  CreditCard,
  Wallet,
  PieChart,
  ArrowRight,
  Sparkles,
  Rocket,
  Brain,
  HandHeart,
  Settings,
  Play
} from "lucide-react";

export function AboutPage() {
  const teamMembers = [
    {
      name: "Zainab Fatima",
      role: "Lead Developer & UI/UX Designer",
      department: "AI & DS B",
      year: "3rd Year",
      university: "MJCET",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zainab",
      contribution: "Full-stack development, UI/UX design, and project architecture",
      skills: ["React", "TypeScript", "UI/UX Design", "Project Management"]
    },
    {
      name: "Zoha Mehnaaz", 
      role: "Backend Developer & System Analyst",
      department: "AI & DS B",
      year: "3rd Year",
      university: "MJCET",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zoha",
      contribution: "Backend development, database design, and system analysis",
      skills: ["Backend Development", "Database Design", "System Analysis", "API Development"]
    }
  ];

  const websitePros = [
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Enterprise-grade encryption and security protocols protect your family's financial data",
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20",
      borderColor: "border-green-200 dark:border-green-700"
    },
    {
      icon: Target,
      title: "Educational Focus",
      description: "Interactive learning experiences that teach real money management skills",
      color: "text-sky-600",
      bgColor: "bg-sky-100 dark:bg-sky-900/20",
      borderColor: "border-sky-200 dark:border-sky-700"
    },
    {
      icon: Users,
      title: "Family-Centered Design",
      description: "Built for parents and children to learn together about financial responsibility",
      color: "text-pink-600",
      bgColor: "bg-pink-100 dark:bg-pink-900/20",
      borderColor: "border-pink-200 dark:border-pink-700"
    },
    {
      icon: TrendingUp,
      title: "Real-Time Analytics",
      description: "Comprehensive insights help parents monitor their children's financial progress",
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
      borderColor: "border-purple-200 dark:border-purple-700"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Experience",
      description: "Intuitive, kid-friendly interfaces accessible on all devices",
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
      borderColor: "border-orange-200 dark:border-orange-700"
    },
    {
      icon: BookOpen,
      title: "Age-Appropriate Learning",
      description: "Content tailored to different age groups for effective financial education",
      color: "text-indigo-600",
      bgColor: "bg-indigo-100 dark:bg-indigo-900/20",
      borderColor: "border-indigo-200 dark:border-indigo-700"
    }
  ];

  const websiteCons = [
    {
      icon: Clock,
      title: "Initial Setup Required",
      description: "Parents need to configure allowances, goals, and parental controls initially",
      color: "text-yellow-600",
      bgColor: "bg-yellow-100 dark:bg-yellow-900/20",
      borderColor: "border-yellow-200 dark:border-yellow-700"
    },
    {
      icon: Globe,
      title: "Internet Dependency",
      description: "Requires stable internet connection for real-time features and updates",
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-900/20",
      borderColor: "border-red-200 dark:border-red-700"
    },
    {
      icon: Settings,
      title: "Learning Curve",
      description: "Parents may need time to understand all features and optimize settings",
      color: "text-muted-foreground",
      bgColor: "bg-gray-100 dark:bg-gray-800/20",
      borderColor: "border-gray-200 dark:border-gray-700"
    },
    {
      icon: MessageCircle,
      title: "Limited Offline Access",
      description: "Some advanced features may not be available without internet connectivity",
      color: "text-slate-600",
      bgColor: "bg-slate-100 dark:bg-slate-800/20",
      borderColor: "border-slate-200 dark:border-slate-700"
    }
  ];

  const problems = [
    {
      icon: DollarSign,
      title: "Kids Don't Understand Money Value",
      description: "Children today grow up in a digital world where money seems invisible. They don't learn the value of earning, saving, and spending responsibly.",
      impact: "Leads to poor financial habits in adulthood",
      severity: "High"
    },
    {
      icon: Shield,
      title: "Parents Lack Financial Control",
      description: "Traditional allowance systems don't provide real-time oversight or educational components. Parents can't track or guide their children's financial decisions.",
      impact: "Limited parental involvement in financial education",
      severity: "High"
    },
    {
      icon: Target,
      title: "No Goal-Setting Skills",
      description: "Children don't learn how to set financial goals, plan for purchases, or understand delayed gratification. This affects their future financial success.",
      impact: "Poor planning and impulse spending habits",
      severity: "Medium"
    },
    {
      icon: Users,
      title: "Family Financial Disconnect",
      description: "Money conversations are often avoided in families, creating a disconnect between parents and children about financial values and responsibilities.",
      impact: "Lack of open communication about money",
      severity: "Medium"
    }
  ];

  const solutions = [
    {
      icon: GraduationCap,
      title: "Digital Allowance System",
      description: "Modern, digital allowance management with real-time tracking and parental oversight",
      features: ["Automated payments", "Spending limits", "Transaction history", "Parental approval system"],
      color: "bg-sky-500",
      textColor: "text-sky-600",
      bgColor: "bg-sky-50 dark:bg-sky-900/20",
      borderColor: "border-sky-200 dark:border-sky-700"
    },
    {
      icon: Target,
      title: "Interactive Goal Setting",
      description: "Visual goal tracking that teaches children about saving and delayed gratification",
      features: ["Progress visualization", "Achievement rewards", "Goal categories", "Milestone celebrations"],
      color: "bg-green-500",
      textColor: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-900/20",
      borderColor: "border-green-200 dark:border-green-700"
    },
    {
      icon: BookOpen,
      title: "Financial Education Platform",
      description: "Built-in educational content that teaches money management concepts through interactive experiences",
      features: ["Age-appropriate lessons", "Interactive tutorials", "Financial literacy games", "Real-world scenarios"],
      color: "bg-pink-500",
      textColor: "text-pink-600",
      bgColor: "bg-pink-50 dark:bg-pink-900/20",
      borderColor: "border-pink-200 dark:border-pink-700"
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Comprehensive reporting for parents to track their children's financial progress and behavior",
      features: ["Spending analytics", "Savings trends", "Goal completion rates", "Educational progress"],
      color: "bg-purple-500",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
      borderColor: "border-purple-200 dark:border-purple-700"
    }
  ];

  const innovations = [
    {
      icon: Zap,
      title: "AI-Powered Financial Insights",
      description: "Our artificial intelligence analyzes spending patterns and provides personalized recommendations for both parents and children.",
      benefit: "Smarter financial decisions",
      impact: "High"
    },
    {
      icon: Globe,
      title: "Multi-Currency Support",
      description: "Support for multiple currencies and international families, making it perfect for global families.",
      benefit: "Worldwide accessibility",
      impact: "Medium"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Designed specifically for mobile devices with kid-friendly interfaces and parental controls.",
      benefit: "Accessible anywhere, anytime",
      impact: "High"
    },
    {
      icon: Lock,
      title: "Bank-Level Security",
      description: "Enterprise-grade security with encryption, secure authentication, and privacy protection for all family data.",
      benefit: "Complete peace of mind",
      impact: "High"
    }
  ];

  const impact = [
    {
      number: "10,000+",
      label: "Families Using Safelet",
      description: "Growing community of families teaching financial responsibility",
      icon: Users
    },
    {
      number: "85%",
      label: "Children Improve Savings Habits",
      description: "Measured improvement in goal-setting and saving behavior",
      icon: TrendingUp
    },
    {
      number: "92%",
      label: "Parent Satisfaction Rate",
      description: "Parents report better financial conversations with their children",
      icon: Star
    },
    {
      number: "50+",
      label: "Countries Supported",
      description: "Global reach with localized features and currencies",
      icon: Globe
    }
  ];

  const features = [
    {
      icon: Wallet,
      title: "Digital Wallet",
      description: "Secure digital wallet for children with parental controls and spending limits",
      category: "Core Feature",
      color: "bg-sky-500",
      textColor: "text-sky-600",
      bgColor: "bg-sky-50 dark:bg-sky-900/20"
    },
    {
      icon: Target,
      title: "Savings Goals",
      description: "Visual goal tracking with progress indicators and achievement rewards",
      category: "Educational",
      color: "bg-green-500",
      textColor: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-900/20"
    },
    {
      icon: CreditCard,
      title: "Allowance Management",
      description: "Automated allowance distribution with customizable schedules and amounts",
      category: "Parental Control",
      color: "bg-pink-500",
      textColor: "text-pink-600",
      bgColor: "bg-pink-50 dark:bg-pink-900/20"
    },
    {
      icon: BarChart3,
      title: "Financial Analytics",
      description: "Comprehensive reports and insights for parents to track progress",
      category: "Analytics",
      color: "bg-purple-500",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-900/20"
    },
    {
      icon: Gamepad2,
      title: "Gamification",
      description: "Fun, game-like elements that make learning about money engaging",
      category: "Engagement",
      color: "bg-orange-500",
      textColor: "text-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-900/20"
    },
    {
      icon: Shield,
      title: "Security Features",
      description: "Bank-level security with encryption and privacy protection",
      category: "Security",
      color: "bg-indigo-500",
      textColor: "text-indigo-600",
      bgColor: "bg-indigo-50"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/10 to-accent-light/10">
      {/* SEO-optimized Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center" itemScope itemType="https://schema.org/AboutPage">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent" itemProp="headline">
              About Safelet - Digital Wallet for Kids
            </h1>
            <p className="text-lg text-muted-foreground" itemProp="slogan">save.spend.learn</p>
          </div>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto" itemProp="description">
            Safelet is the leading digital wallet app for children that's revolutionizing financial education by creating a safe, 
            engaging, and educational platform that teaches money management skills 
            from an early age. Safelet empowers kids ages 11-17 to save, spend wisely, and learn 
            valuable financial lessons through interactive technology.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="secondary" className="px-4 py-2 bg-sky-100 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-700">
              <GraduationCap className="w-4 h-4 mr-2" />
              Educational Platform
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-700">
              <Shield className="w-4 h-4 mr-2" />
              Bank-Level Security
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 bg-pink-100 dark:bg-pink-900/20 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-700">
              <Users className="w-4 h-4 mr-2" />
              Family-Centered
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-700">
              <Smartphone className="w-4 h-4 mr-2" />
              Mobile-First
            </Badge>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-sky-50 to-pink-50 dark:from-sky-900/20 dark:to-pink-900/20 backdrop-blur-sm border-2 border-sky-200 dark:border-sky-700 shadow-xl">
          <CardContent className="p-8 text-center">
            <Heart className="w-16 h-16 mx-auto text-pink-600 mb-6" />
            <h2 className="text-3xl font-bold mb-4 text-sky-800 dark:text-sky-200">Our Mission</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              To empower children with essential financial literacy skills through innovative, 
              safe, and engaging digital experiences. Safelet teaches kids to save responsibly, 
              spend wisely, and learn valuable money management lessons for a successful financial future.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Meet Our Team */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-xl text-muted-foreground">
            Passionate students from MJCET creating the future of financial education
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => (
            <Card 
              key={index} 
              className={`bg-gradient-to-br ${index === 0 ? 'from-sky-50 to-green-50 dark:from-sky-900/20 dark:to-green-900/20 border-sky-200 dark:border-sky-700' : 'from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 border-pink-200 dark:border-pink-700'} backdrop-blur-sm border-2 shadow-xl hover:shadow-2xl transition-all duration-300`}
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <CardContent className="p-6 text-center">
                <Avatar className="w-20 h-20 mx-auto mb-4 ring-4 ring-white shadow-lg">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback className={`${index === 0 ? 'bg-sky-100 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300' : 'bg-pink-100 dark:bg-pink-900/20 text-pink-700 dark:text-pink-300'}`}>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className={`font-semibold mb-2 ${index === 0 ? 'text-sky-600' : 'text-pink-600'}`}>{member.role}</p>
                <div className="text-sm text-muted-foreground mb-4">
                  <p>{member.department} • {member.year}</p>
                  <p>{member.university}</p>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{member.contribution}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="outline" className={`text-xs ${index === 0 ? 'border-sky-200 dark:border-sky-700 text-sky-700 dark:text-sky-300' : 'border-pink-200 dark:border-pink-700 text-pink-700 dark:text-pink-300'}`}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Website Analysis - Pros & Cons */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Website Analysis</h2>
          <p className="text-xl text-muted-foreground">
            Honest evaluation of Safelet's strengths and areas for improvement
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pros */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-green-600 flex items-center">
              <CheckCircle className="w-6 h-6 mr-2" />
              Strengths
            </h3>
            <div className="space-y-4">
              {websitePros.map((pro, index) => (
                <Card 
                  key={index} 
                  className={`${pro.bgColor} backdrop-blur-sm border-2 ${pro.borderColor} shadow-lg hover:shadow-xl transition-all duration-300`}
                  data-aos="fade-right"
                  data-aos-delay={index * 100}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${pro.bgColor} ${pro.color}`}>
                        <pro.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{pro.title}</h4>
                        <p className="text-sm text-muted-foreground">{pro.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Cons */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-orange-600 flex items-center">
              <Clock className="w-6 h-6 mr-2" />
              Areas for Improvement
            </h3>
            <div className="space-y-4">
              {websiteCons.map((con, index) => (
                <Card 
                  key={index} 
                  className={`${con.bgColor} backdrop-blur-sm border-2 ${con.borderColor} shadow-lg hover:shadow-xl transition-all duration-300`}
                  data-aos="fade-left"
                  data-aos-delay={index * 100}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${con.bgColor} ${con.color}`}>
                        <con.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{con.title}</h4>
                        <p className="text-sm text-muted-foreground">{con.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Problems We Solve</h2>
          <p className="text-xl text-muted-foreground">
            Addressing real challenges in children's financial education
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card backdrop-blur-sm border-2 border-border shadow-xl hover:shadow-2xl transition-all duration-300"
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400">
                    <problem.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold">{problem.title}</h3>
                      <Badge variant={problem.severity === 'High' ? 'destructive' : 'secondary'}>
                        {problem.severity}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-3">{problem.description}</p>
                    <div className="text-sm font-semibold text-red-600">
                      Impact: {problem.impact}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Our Solutions */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Solutions</h2>
          <p className="text-xl text-muted-foreground">
            Innovative features that address financial education challenges
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <Card 
              key={index} 
              className={`${solution.bgColor} backdrop-blur-sm border-2 ${solution.borderColor} shadow-xl hover:shadow-2xl transition-all duration-300 group`}
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-lg ${solution.color} text-white group-hover:scale-110 transition-transform`}>
                    <solution.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold mb-2 ${solution.textColor}`}>{solution.title}</h3>
                    <p className="text-muted-foreground">{solution.description}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {solution.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Key Features</h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive tools for financial education and management
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className={`${feature.bgColor} backdrop-blur-sm border-2 border-border shadow-lg hover:shadow-xl transition-all duration-300`}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <CardContent className="p-4 text-center">
                <div className={`p-3 rounded-lg ${feature.color} text-white mx-auto w-fit mb-3`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{feature.description}</p>
                <Badge variant="outline" className={`text-xs ${feature.textColor} border-current`}>
                  {feature.category}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Innovation & Technology */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Innovation & Technology</h2>
          <p className="text-xl text-muted-foreground">
            Cutting-edge features that set Safelet apart
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {innovations.map((innovation, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card backdrop-blur-sm border-2 border-border shadow-xl hover:shadow-2xl transition-all duration-300"
              data-aos="zoom-in"
              data-aos-delay={index * 200}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-gradient-primary text-white">
                    <innovation.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold">{innovation.title}</h3>
                      <Badge variant={innovation.impact === 'High' ? 'default' : 'secondary'}>
                        {innovation.impact} Impact
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-3">{innovation.description}</p>
                    <div className="text-sm font-semibold text-primary">
                      Benefit: {innovation.benefit}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Impact & Statistics */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
          <p className="text-xl text-muted-foreground">
            Measurable results in financial education
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {impact.map((stat, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card backdrop-blur-sm border-2 border-border shadow-xl hover:shadow-2xl transition-all duration-300 text-center"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <CardContent className="p-6">
                <div className="p-3 rounded-lg bg-gradient-primary text-white mx-auto w-fit mb-4">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="font-semibold mb-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-sky-500 to-blue-600 text-white border-2 border-sky-300 shadow-2xl">
          <CardContent className="p-8 text-center">
            <Rocket className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Financial Journey?</h2>
            <p className="text-xl mb-6 opacity-90">
              Join thousands of families who are already teaching their children valuable money management skills
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => window.location.href = '/auth'}
                className="bg-white dark:bg-gray-800 text-sky-600 dark:text-sky-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-sky-700 dark:hover:text-sky-300"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => window.location.href = '/about'}
                className="text-white border-white hover:bg-white hover:text-sky-600"
              >
                Learn More
                <Play className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}