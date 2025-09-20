import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, LogIn, UserPlus, Mail, Lock, User, Shield, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export default function Connect() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(formData.email, formData.password);
      toast({
        title: "Login Successful!",
        description: "Welcome back to Alumni Luxe",
      });
      navigate('/alumni/dashboard');
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid email or password",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signup(formData.name, formData.email, formData.password);
      toast({
        title: "Account Created!",
        description: "Welcome to Alumni Luxe",
      });
      navigate('/alumni/dashboard');
    } catch (error: any) {
      toast({
        title: "Signup Failed",
        description: error.message || "Failed to create account",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-container section-padding-sm">
      {/* Decorative Hero Background */}
      <section className="hero-section">
        <div className="absolute inset-0 z-0">
          <div className="h-full w-full gradient-hero opacity-20" />
          <div className="hero-overlay" />
        </div>

        <div className="relative z-10 container-width content-width py-16">
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="outline"
              className="glass border-primary/30 hover:bg-primary/10"
              onClick={() => navigate('/')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go back
            </Button>

            <div className="hidden md:flex items-center text-sm text-muted-foreground">
              <Shield className="h-4 w-4 mr-2 text-primary" />
              Secure alumni access
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-primary mr-2" />
              <h1 className="section-title m-0">Connect with Alumni</h1>
            </div>
            <p className="page-subtitle text-width">
              Sign in or create an account to join conversations, RSVP faster, and access exclusive
              mentorship features.
            </p>
          </motion.div>

          {/* Auth Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="glass border-0 shadow-lg max-w-3xl mx-auto overflow-hidden">
              <CardHeader>
                <Tabs defaultValue="login" value={activeTab} onValueChange={(v) => setActiveTab(v as 'login' | 'signup')}>
                  <TabsList className="grid grid-cols-2 glass border-0">
                    <TabsTrigger value="login" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <LogIn className="w-4 h-4 mr-2" /> Sign in
                    </TabsTrigger>
                    <TabsTrigger value="signup" className="data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
                      <UserPlus className="w-4 h-4 mr-2" /> Sign up
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="login" className="mt-8">
                    <CardContent className="space-y-6">
                      <form onSubmit={handleLogin} className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="login-email">Email</Label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input 
                                id="login-email" 
                                type="email" 
                                placeholder="you@example.com" 
                                className="pl-9 border-0 bg-muted/50 focus:bg-background"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="login-password">Password</Label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input 
                                id="login-password" 
                                type="password" 
                                placeholder="Enter password" 
                                className="pl-9 border-0 bg-muted/50 focus:bg-background"
                                value={formData.password}
                                onChange={(e) => handleInputChange('password', e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          <Button 
                            type="submit"
                            className="w-full gradient-primary text-white border-0 hover:opacity-90"
                            disabled={isLoading}
                          >
                            {isLoading ? (
                              <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                Signing in...
                              </>
                            ) : (
                              'Sign in'
                            )}
                          </Button>
                        </div>

                        <div className="rounded-2xl gradient-glass p-6">
                          <h3 className="text-lg font-semibold mb-2">Why sign in?</h3>
                          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                            <li>Message mentors and peers</li>
                            <li>Faster event RSVPs</li>
                            <li>Save your preferences</li>
                          </ul>
                        </div>
                      </form>
                    </CardContent>
                  </TabsContent>

                  <TabsContent value="signup" className="mt-8">
                    <CardContent className="space-y-6">
                      <form onSubmit={handleSignup} className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="signup-name">Full name</Label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input 
                                id="signup-name" 
                                placeholder="Jane Doe" 
                                className="pl-9 border-0 bg-muted/50 focus:bg-background"
                                value={formData.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="signup-email">Email</Label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input 
                                id="signup-email" 
                                type="email" 
                                placeholder="you@example.com" 
                                className="pl-9 border-0 bg-muted/50 focus:bg-background"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="signup-password">Password</Label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input 
                                id="signup-password" 
                                type="password" 
                                placeholder="Create a strong password" 
                                className="pl-9 border-0 bg-muted/50 focus:bg-background"
                                value={formData.password}
                                onChange={(e) => handleInputChange('password', e.target.value)}
                                required
                                minLength={6}
                              />
                            </div>
                          </div>
                          <Button 
                            type="submit"
                            className="w-full gradient-secondary text-white border-0 hover:opacity-90"
                            disabled={isLoading}
                          >
                            {isLoading ? (
                              <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                Creating account...
                              </>
                            ) : (
                              'Create account'
                            )}
                          </Button>
                        </div>

                        <div className="rounded-2xl gradient-glass p-6">
                          <h3 className="text-lg font-semibold mb-2">Unlock alumni perks</h3>
                          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                            <li>Mentorship opportunities</li>
                            <li>Invite-only events</li>
                            <li>Exclusive directory access</li>
                          </ul>
                        </div>
                      </form>
                    </CardContent>
                  </TabsContent>
                </Tabs>
              </CardHeader>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}


