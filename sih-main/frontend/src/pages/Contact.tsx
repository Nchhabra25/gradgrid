import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Linkedin, Globe, Send, User, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockAmbassadors } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: ''
  });
  const { toast } = useToast();

  const campusAmbassadors = mockAmbassadors.filter(amb => amb.type === 'campus');
  const alumniAmbassadors = mockAmbassadors.filter(amb => amb.type === 'alumni');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    setContactForm({
      name: '',
      email: '',
      subject: '',
      category: '',
      message: ''
    });
  };

  const contactCategories = [
    'General Inquiry',
    'Technical Support',
    'Mentorship Program',
    'Event Organization',
    'Alumni Directory',
    'Feedback & Suggestions'
  ];

  const AmbassadorCard = ({ ambassador, index }: { ambassador: any; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="glass hover-lift border-0 shadow-lg group">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4 mb-4">
            <img
              src={ambassador.avatar}
              alt={ambassador.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                {ambassador.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-1">{ambassador.role}</p>
              {ambassador.department && (
                <p className="text-xs text-muted-foreground">{ambassador.department}</p>
              )}
            </div>
            <Badge className={`${
              ambassador.type === 'campus' ? 'gradient-secondary' : 'gradient-accent'
            } text-white border-0 text-xs`}>
              {ambassador.type === 'campus' ? <User className="w-3 h-3 mr-1" /> : <GraduationCap className="w-3 h-3 mr-1" />}
              {ambassador.type === 'campus' ? 'Campus' : 'Alumni'}
            </Badge>
          </div>

          <div className="flex space-x-2">
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={() => window.open(`mailto:${ambassador.email}`)}
            >
              <Mail className="h-3 w-3" />
            </Button>
            
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={() => window.open(ambassador.linkedin, '_blank')}
            >
              <Linkedin className="h-3 w-3" />
            </Button>
            
            {ambassador.portfolio && (
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => window.open(ambassador.portfolio, '_blank')}
              >
                <Globe className="h-3 w-3" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="page-container section-padding-sm">
      <div className="container-width">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Phone className="h-8 w-8 text-primary mr-3" />
            <h1 className="page-title">Contact Us</h1>
          </div>
          <p className="page-subtitle text-width">
            Get in touch with our campus and alumni ambassadors. We're here to help you 
            with any questions about the platform, events, or opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Send className="h-5 w-5 mr-2 text-primary" />
                  Send us a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Your full name"
                        required
                        className="border-0 bg-muted/50 focus:bg-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="your.email@example.com"
                        required
                        className="border-0 bg-muted/50 focus:bg-background"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select value={contactForm.category} onValueChange={(value) => setContactForm(prev => ({ ...prev, category: value }))}>
                        <SelectTrigger className="border-0 bg-muted/50 focus:bg-background">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {contactCategories.map(category => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm(prev => ({ ...prev, subject: e.target.value }))}
                        placeholder="Brief subject line"
                        required
                        className="border-0 bg-muted/50 focus:bg-background"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Tell us more about your inquiry..."
                      required
                      rows={6}
                      className="border-0 bg-muted/50 focus:bg-background resize-none"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full gradient-primary hover:opacity-90 text-white border-0 shadow-lg">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Ambassadors */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            {/* Campus Ambassadors */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <User className="h-6 w-6 mr-2 text-secondary" />
                Campus Ambassadors
              </h2>
              <div className="space-y-4">
                {campusAmbassadors.map((ambassador, index) => (
                  <AmbassadorCard key={ambassador.id} ambassador={ambassador} index={index} />
                ))}
              </div>
            </div>

            {/* Alumni Ambassadors */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <GraduationCap className="h-6 w-6 mr-2 text-accent" />
                Alumni Ambassadors
              </h2>
              <div className="space-y-4">
                {alumniAmbassadors.map((ambassador, index) => (
                  <AmbassadorCard key={ambassador.id} ambassador={ambassador} index={index} />
                ))}
              </div>
            </div>

            {/* Quick Contact Info */}
            <Card className="glass border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Quick Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm">alumni@jims.edu</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="text-sm">+91 11 2345 6789</span>
                </div>
                <div className="pt-2">
                  <p className="text-xs text-muted-foreground">
                    We typically respond within 24 hours during business days.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;