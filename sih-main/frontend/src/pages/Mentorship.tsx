import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Star, Send, Heart, Lightbulb, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import AlumniCard from '@/components/AlumniCard';
import { mockAlumni } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

const Mentorship = () => {
  const [requestForm, setRequestForm] = useState({
    name: '',
    email: '',
    currentYear: '',
    course: '',
    interests: '',
    goals: '',
    message: ''
  });
  const { toast } = useToast();

  const starAlumni = mockAlumni.filter(alumni => alumni.isStarStudent);
  const availableMentors = mockAlumni.filter(alumni => alumni.mentorshipAvailable);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mentorship Request Sent!",
      description: "We'll match you with a suitable mentor and send you an email within 48 hours.",
    });
    setRequestForm({
      name: '',
      email: '',
      currentYear: '',
      course: '',
      interests: '',
      goals: '',
      message: ''
    });
  };

  const mentorshipBenefits = [
    {
      icon: Target,
      title: 'Career Guidance',
      description: 'Get personalized advice on career paths, industry insights, and professional growth strategies.',
    },
    {
      icon: Heart,
      title: 'Personal Development',
      description: 'Develop soft skills, build confidence, and learn from real-world experiences.',
    },
    {
      icon: Lightbulb,
      title: 'Skill Enhancement',
      description: 'Learn new technologies, improve existing skills, and stay updated with industry trends.',
    },
  ];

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
            <UserCheck className="h-8 w-8 text-primary mr-3" />
            <h1 className="page-title">Mentorship Program</h1>
          </div>
          <p className="page-subtitle text-width">
            Connect with industry leaders and successful alumni who are ready to guide you 
            on your professional journey. Get personalized mentorship and unlock your potential.
          </p>
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-center mb-8">Why Choose Our Mentorship Program?</h2>
          <div className="grid-responsive grid-3">
            {mentorshipBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="glass hover-lift border-0 shadow-lg text-center group">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <benefit.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Star Alumni Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <Badge className="mb-4 gradient-accent text-white border-0 px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              Featured Mentors
            </Badge>
            <h2 className="text-3xl font-bold mb-4">Top 10 Star Alumni</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our most accomplished alumni who have made significant impacts in their fields 
              and are passionate about mentoring the next generation.
            </p>
          </div>

          <div className="grid-responsive grid-3 mb-8">
            {starAlumni.slice(0, 6).map((alumni, index) => (
              <AlumniCard key={alumni.id} alumni={alumni} index={index} />
            ))}
          </div>

          {starAlumni.length > 6 && (
            <div className="text-center">
              <Button variant="outline" className="glass border-primary/30 hover:bg-primary/10">
                View All Star Alumni
              </Button>
            </div>
          )}
        </motion.div>

        {/* Available Mentors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Available Mentors</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              All alumni currently available for mentorship. Connect with professionals 
              from diverse industries and expertise areas.
            </p>
          </div>

          <div className="grid-responsive grid-3">
            {availableMentors.map((alumni, index) => (
              <AlumniCard key={alumni.id} alumni={alumni} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Request Mentorship CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Card className="glass border-0 shadow-lg max-w-2xl mx-auto">
            <CardHeader>
              <h2 className="text-2xl font-bold">Ready to Get Started?</h2>
              <p className="text-muted-foreground">
                Fill out our mentorship request form and we'll match you with the perfect mentor 
                based on your interests and goals.
              </p>
            </CardHeader>
            <CardContent>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="gradient-primary hover:opacity-90 text-white border-0 shadow-lg">
                    <Send className="mr-2 h-5 w-5" />
                    Request Mentorship
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Mentorship Request</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={requestForm.name}
                          onChange={(e) => setRequestForm(prev => ({ ...prev, name: e.target.value }))}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={requestForm.email}
                          onChange={(e) => setRequestForm(prev => ({ ...prev, email: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="currentYear">Current Year</Label>
                        <Input
                          id="currentYear"
                          value={requestForm.currentYear}
                          onChange={(e) => setRequestForm(prev => ({ ...prev, currentYear: e.target.value }))}
                          placeholder="e.g., 3rd Year"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="course">Course</Label>
                        <Input
                          id="course"
                          value={requestForm.course}
                          onChange={(e) => setRequestForm(prev => ({ ...prev, course: e.target.value }))}
                          placeholder="e.g., Computer Science"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="interests">Areas of Interest</Label>
                      <Input
                        id="interests"
                        value={requestForm.interests}
                        onChange={(e) => setRequestForm(prev => ({ ...prev, interests: e.target.value }))}
                        placeholder="e.g., Software Development, Data Science"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="goals">Career Goals</Label>
                      <Textarea
                        id="goals"
                        value={requestForm.goals}
                        onChange={(e) => setRequestForm(prev => ({ ...prev, goals: e.target.value }))}
                        placeholder="Describe your career aspirations..."
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Additional Message (Optional)</Label>
                      <Textarea
                        id="message"
                        value={requestForm.message}
                        onChange={(e) => setRequestForm(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Any specific requests or preferences..."
                      />
                    </div>

                    <Button type="submit" className="w-full gradient-primary hover:opacity-90 text-white border-0">
                      Submit Request
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Mentorship;