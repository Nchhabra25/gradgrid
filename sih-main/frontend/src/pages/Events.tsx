import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Coffee, Briefcase, Users, MapPin, Clock, User, Check, Music, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockEvents } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

const Events = () => {
  const [rsvpedEvents, setRsvpedEvents] = useState<string[]>([]);
  const { toast } = useToast();

  const handleRSVP = (eventId: string, eventTitle: string) => {
    if (rsvpedEvents.includes(eventId)) {
      setRsvpedEvents(prev => prev.filter(id => id !== eventId));
      toast({
        title: "RSVP Cancelled",
        description: `You've cancelled your RSVP for "${eventTitle}"`,
      });
    } else {
      setRsvpedEvents(prev => [...prev, eventId]);
      toast({
        title: "RSVP Confirmed!",
        description: `You're now registered for "${eventTitle}". Check your email for details.`,
      });
    }
  };

  const coffeeEvents = mockEvents.filter(event => event.type === 'coffee' && !event.isPastEvent);
  const interviewEvents = mockEvents.filter(event => event.type === 'interview' && !event.isPastEvent);
  const visitEvents = mockEvents.filter(event => event.type === 'visit' && !event.isPastEvent);
  const culturalEvents = mockEvents.filter(event => event.type === 'cultural' && !event.isPastEvent);
  const webinarEvents = mockEvents.filter(event => event.type === 'webinar' && !event.isPastEvent);
  const upcomingEvents = mockEvents.filter(event => !event.isPastEvent);
  const pastEvents = mockEvents.filter(event => event.isPastEvent);

  const EventCard = ({ event, index }: { event: any; index: number }) => {
    const isRSVPed = rsvpedEvents.includes(event.id);
    const isFullyBooked = event.attendees >= event.maxAttendees;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <Card className="glass hover-professional border-0 shadow-lg group overflow-hidden">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between mb-3">
              <Badge className={`${
                event.type === 'coffee' ? 'bg-amber-500' : 
                event.type === 'interview' ? 'bg-blue-500' : 
                event.type === 'visit' ? 'bg-purple-500' :
                event.type === 'cultural' ? 'bg-pink-500' : 'bg-green-500'
              } text-white border-0 shadow-lg`}>
                {event.type === 'coffee' && <Coffee className="w-3 h-3 mr-1" />}
                {event.type === 'interview' && <Briefcase className="w-3 h-3 mr-1" />}
                {event.type === 'visit' && <Users className="w-3 h-3 mr-1" />}
                {event.type === 'cultural' && <Music className="w-3 h-3 mr-1" />}
                {event.type === 'webinar' && <Video className="w-3 h-3 mr-1" />}
                {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
              </Badge>
              {isRSVPed && (
                <Badge className="gradient-secondary text-white border-0">
                  <Check className="w-3 h-3 mr-1" />
                  Registered
                </Badge>
              )}
            </div>

            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors mb-2">
              {event.title}
            </h3>

            <p className="text-muted-foreground text-sm leading-relaxed">
              {event.description}
            </p>
          </CardHeader>

          <CardContent className="pt-0">
            {/* Event Details */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="w-4 h-4 mr-2 text-primary" />
                <span className="font-medium mr-2">{event.date}</span>
                <Clock className="w-4 h-4 mr-2 ml-4 text-primary" />
                <span>{event.time}</span>
              </div>

              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mr-2 text-primary" />
                <span>{event.venue}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={event.alumni.avatar}
                    alt={event.alumni.name}
                    className="w-10 h-10 rounded-full ring-2 ring-primary/20"
                  />
                  <div>
                    <p className="font-medium text-sm">{event.alumni.name}</p>
                    <p className="text-xs text-muted-foreground">{event.alumni.role}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-medium">
                    {event.attendees}/{event.maxAttendees}
                  </p>
                  <p className="text-xs text-muted-foreground">attending</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <Button
                onClick={() => handleRSVP(event.id, event.title)}
                disabled={isFullyBooked && !isRSVPed}
                className={`flex-1 font-medium ${
                  isRSVPed 
                    ? 'bg-secondary hover:bg-secondary/90 text-secondary-foreground' 
                    : isFullyBooked 
                      ? 'bg-muted text-muted-foreground cursor-not-allowed'
                      : 'gradient-primary hover:opacity-90 text-white'
                } border-0 shadow-lg transition-all duration-300`}
              >
                {isFullyBooked && !isRSVPed ? (
                  'Fully Booked'
                ) : isRSVPed ? (
                  <span className="flex items-center justify-center">
                    <Check className="w-4 h-4 mr-2" />
                    Registered
                  </span>
                ) : (
                  'RSVP Now'
                )}
              </Button>
              
              {!event.isPastEvent && (
                <Button
                  variant="outline"
                  size="sm"
                  className="px-3 glass border-primary/30 hover:bg-primary/10"
                  onClick={() => toast({ title: "Calendar Integration", description: "Calendar functionality coming soon!" })}
                >
                  <Calendar className="w-4 h-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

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
            <Calendar className="h-8 w-8 text-primary mr-3" />
            <h1 className="page-title">Alumni Events</h1>
          </div>
          <p className="page-subtitle text-width">
            Join fellow alumni for coffee chats, mock interviews, and inspiring talks. 
            Network, learn, and grow together in our vibrant community.
          </p>
        </motion.div>

        {/* Event Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-7 glass border-0 mb-8">
              <TabsTrigger value="upcoming" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="past" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Past
              </TabsTrigger>
              <TabsTrigger value="coffee" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Coffee className="w-4 h-4" />
              </TabsTrigger>
              <TabsTrigger value="interview" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Briefcase className="w-4 h-4" />
              </TabsTrigger>
              <TabsTrigger value="visit" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Users className="w-4 h-4" />
              </TabsTrigger>
              <TabsTrigger value="cultural" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Music className="w-4 h-4" />
              </TabsTrigger>
              <TabsTrigger value="webinar" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Video className="w-4 h-4" />
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="mt-8">
              <div className="space-content">
                <div className="grid-responsive grid-3">
                  {upcomingEvents.map((event, index) => (
                    <EventCard key={event.id} event={event} index={index} />
                  ))}
                </div>
                {upcomingEvents.length === 0 && (
                  <div className="text-center py-12 glass rounded-2xl border-0">
                    <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No Upcoming Events</h3>
                    <p className="text-muted-foreground">Check back soon for new events!</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="past" className="mt-8">
              <div className="space-content">
                {/* Past Events Hero */}
                <div className="hero-section rounded-2xl mb-12 h-64 md:h-80">
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&h=600&fit=crop"
                      alt="Past Alumni Events" 
                      className="w-full h-full object-cover"
                    />
                    <div className="hero-overlay rounded-2xl" />
                  </div>
                  <div className="relative z-10 h-full flex items-center justify-center text-center text-white">
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold mb-4">Memories That Last</h3>
                      <p className="text-lg md:text-xl opacity-90">Relive the amazing moments from our past events</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid-responsive grid-3">
                  {pastEvents.map((event, index) => (
                    <EventCard key={event.id} event={event} index={index} />
                  ))}
                </div>
                {pastEvents.length === 0 && (
                  <div className="text-center py-12 glass rounded-2xl border-0">
                    <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No Past Events</h3>
                    <p className="text-muted-foreground">Event history will appear here.</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="coffee" className="mt-8">
              <div className="grid-responsive grid-3">
                {coffeeEvents.map((event, index) => (
                  <EventCard key={event.id} event={event} index={index} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="interview" className="mt-8">
              <div className="grid-responsive grid-3">
                {interviewEvents.map((event, index) => (
                  <EventCard key={event.id} event={event} index={index} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="visit" className="mt-8">
              <div className="grid-responsive grid-3">
                {visitEvents.map((event, index) => (
                  <EventCard key={event.id} event={event} index={index} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="cultural" className="mt-8">
              <div className="grid-responsive grid-3">
                {culturalEvents.map((event, index) => (
                  <EventCard key={event.id} event={event} index={index} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="webinar" className="mt-8">
              <div className="grid-responsive grid-3">
                {webinarEvents.map((event, index) => (
                  <EventCard key={event.id} event={event} index={index} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16 py-12 glass rounded-2xl border-0"
        >
          <h2 className="section-title">Want to Host an Event?</h2>
          <p className="page-subtitle mb-6 text-width">
            Share your expertise with current students and fellow alumni. 
            Host a coffee chat, conduct mock interviews, or give an inspiring talk.
          </p>
          <Button size="lg" className="gradient-accent hover:opacity-90 text-white border-0 shadow-lg">
            Propose an Event
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Events;