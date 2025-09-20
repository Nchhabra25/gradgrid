import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Users, Coffee, Briefcase, Music, Video, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { eventsAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface Event {
  id: string;
  title: string;
  type: 'coffee' | 'interview' | 'visit' | 'cultural' | 'webinar';
  date: string;
  time: string;
  venue: string;
  description: string;
  organizer: {
    id: string;
    name: string;
    email: string;
    company: string;
    position: string;
  };
  attendees: number;
  maxAttendees: number;
  isUpcoming: boolean;
}

interface EventsTabProps {
  events: Event[];
  isLoading: boolean;
  onRefresh: () => void;
}

const EventsTab: React.FC<EventsTabProps> = ({ events, isLoading, onRefresh }) => {
  const [rsvpedEvents, setRsvpedEvents] = useState<string[]>([]);
  const { toast } = useToast();

  const handleRSVP = async (eventId: string, eventTitle: string) => {
    try {
      if (rsvpedEvents.includes(eventId)) {
        // Cancel RSVP
        setRsvpedEvents(prev => prev.filter(id => id !== eventId));
        toast({
          title: "RSVP Cancelled",
          description: `You've cancelled your RSVP for "${eventTitle}"`,
        });
      } else {
        // RSVP to event
        await eventsAPI.rsvpEvent(eventId);
        setRsvpedEvents(prev => [...prev, eventId]);
        toast({
          title: "RSVP Confirmed!",
          description: `You're now registered for "${eventTitle}". Check your email for details.`,
        });
      }
    } catch (error) {
      console.error('RSVP error:', error);
      toast({
        title: "Error",
        description: "Failed to RSVP to event. Please try again.",
        variant: "destructive",
      });
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'coffee': return <Coffee className="w-3 h-3" />;
      case 'interview': return <Briefcase className="w-3 h-3" />;
      case 'visit': return <Users className="w-3 h-3" />;
      case 'cultural': return <Music className="w-3 h-3" />;
      case 'webinar': return <Video className="w-3 h-3" />;
      default: return <Calendar className="w-3 h-3" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'coffee': return 'bg-amber-500';
      case 'interview': return 'bg-blue-500';
      case 'visit': return 'bg-purple-500';
      case 'cultural': return 'bg-pink-500';
      case 'webinar': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading events...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Upcoming Events</h2>
          <p className="text-muted-foreground">Join fellow alumni for networking and learning opportunities</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          className="glass border-primary/30 hover:bg-primary/10"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Events Grid */}
      {events.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => {
            const isRSVPed = rsvpedEvents.includes(event.id);
            const isFullyBooked = event.attendees >= event.maxAttendees;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass hover-lift border-0 shadow-lg group overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className={`${getEventColor(event.type)} text-white border-0 shadow-lg`}>
                        {getEventIcon(event.type)}
                        <span className="ml-1">{event.type.charAt(0).toUpperCase() + event.type.slice(1)}</span>
                      </Badge>
                      {isRSVPed && (
                        <Badge className="gradient-secondary text-white border-0">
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
                          <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {event.organizer.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">{event.organizer.name}</p>
                            <p className="text-xs text-muted-foreground">{event.organizer.position}</p>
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
                          'Registered'
                        ) : (
                          'RSVP Now'
                        )}
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        className="px-3 glass border-primary/30 hover:bg-primary/10"
                        onClick={() => toast({ 
                          title: "Calendar Integration", 
                          description: "Calendar functionality coming soon!" 
                        })}
                      >
                        <Calendar className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 glass rounded-2xl border-0">
          <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Upcoming Events</h3>
          <p className="text-muted-foreground">Check back soon for new events!</p>
        </div>
      )}
    </div>
  );
};

export default EventsTab;
