import { motion } from 'framer-motion';
import { ArrowRight, Users, Calendar, UserCheck, TrendingUp, Star, Coffee, Briefcase, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AlumniCard from '@/components/AlumniCard';
import { mockAlumni, mockEvents } from '@/data/mockData';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-alumni.jpg';

const Index = () => {
  const starAlumni = mockAlumni.filter(alumni => alumni.isStarStudent);
  const upcomingEvents = mockEvents.slice(0, 3);

  const stats = [
    { label: 'Active Alumni', value: '2,500+', icon: Users },
    { label: 'Events This Year', value: '150+', icon: Calendar },
    { label: 'Mentorship Pairs', value: '300+', icon: UserCheck },
    { label: 'Success Stories', value: '500+', icon: TrendingUp },
  ];

  const quickLinks = [
    { name: 'Find Mentors', href: '/mentorship', icon: UserCheck, color: 'gradient-primary' },
    { name: 'Browse Directory', href: '/directory', icon: Users, color: 'gradient-secondary' },
    { name: 'Join Events', href: '/events', icon: Calendar, color: 'gradient-accent' },
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="hero-section section-padding">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Alumni Community" 
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container-width">
          <div className="content-width text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-6 gradient-primary text-white border-0 px-4 py-2 text-sm font-medium">
                <Globe className="w-4 h-4 mr-2" />
                Next-Gen Alumni Platform
              </Badge>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Connect, Network,{' '}
                <span className="gradient-text">Grow Together</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Join the most innovative alumni community platform. Connect with industry leaders, 
                find mentors, and unlock endless opportunities.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <Button size="lg" className="gradient-primary hover:opacity-90 text-white border-0 shadow-lg hover-glow px-8 py-3">
                  <Link to="/directory" className="flex items-center">
                    Explore Directory <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="glass border-primary/30 hover:bg-primary/10 px-8 py-3">
                  <Link to="/events" className="flex items-center">
                    Upcoming Events <Calendar className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="h-6 w-6 text-primary mr-2" />
                    <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="section-padding-sm bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="section-title">Quick Actions</h2>
            <p className="page-subtitle">Jump right into what matters most</p>
          </div>

          <div className="grid-responsive grid-3 content-width">
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={link.href}>
                  <Card className="glass hover-lift border-0 shadow-lg group cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 ${link.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <link.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {link.name}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {link.name === 'Find Mentors' && 'Connect with industry experts'}
                        {link.name === 'Browse Directory' && 'Discover fellow alumni'}
                        {link.name === 'Join Events' && 'Attend networking sessions'}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Star Alumni */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-12">
            <Badge className="mb-4 gradient-accent text-white border-0 px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              Top Performers
            </Badge>
            <h2 className="section-title">Star Alumni Spotlight</h2>
            <p className="page-subtitle text-width">
              Meet our exceptional alumni who are making waves in their industries and available for mentorship
            </p>
          </div>

          <div className="grid-responsive grid-3 mb-12">
            {starAlumni.slice(0, 10).map((alumni, index) => (
              <AlumniCard key={alumni.id} alumni={alumni} index={index} />
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="outline" className="glass border-primary/30 hover:bg-primary/10">
              <Link to="/directory">
                View All Alumni <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="section-padding-sm bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="section-title">Upcoming Events</h2>
            <p className="page-subtitle">Don't miss these exciting opportunities</p>
          </div>

          <div className="grid-responsive grid-3">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass hover-lift border-0 shadow-lg group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <Badge className={`${
                        event.type === 'coffee' ? 'bg-amber-500' : 
                        event.type === 'interview' ? 'bg-blue-500' : 'bg-purple-500'
                      } text-white border-0`}>
                        {event.type === 'coffee' && <Coffee className="w-3 h-3 mr-1" />}
                        {event.type === 'interview' && <Briefcase className="w-3 h-3 mr-1" />}
                        {event.type === 'visit' && <Users className="w-3 h-3 mr-1" />}
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{event.date}</span>
                    </div>
                    
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <img
                          src={event.alumni.avatar}
                          alt={event.alumni.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-sm font-medium">{event.alumni.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {event.attendees}/{event.maxAttendees} attending
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild size="lg" className="gradient-secondary hover:opacity-90 text-white border-0">
              <Link to="/events">
                View All Events <Calendar className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;