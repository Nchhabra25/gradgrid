// Mock events data - replace with database queries later
const mockEvents = [
  {
    id: '1',
    title: 'Coffee Chat: Career in Tech',
    type: 'coffee',
    date: '2024-02-15',
    time: '3:00 PM',
    venue: 'Cafe Coffee Day, Connaught Place',
    description: 'Informal discussion about breaking into the tech industry and career growth strategies.',
    organizer: {
      id: '1',
      name: 'Priya Sharma',
      email: 'priya.sharma@gmail.com',
      company: 'Google',
      position: 'Senior Software Engineer'
    },
    attendees: 8,
    maxAttendees: 15,
    isUpcoming: true
  },
  {
    id: '2',
    title: 'Mock Interview Session',
    type: 'interview',
    date: '2024-02-18',
    time: '10:00 AM',
    venue: 'JIMS Rohini Campus',
    description: 'Practice interviews for final year students with industry professionals.',
    organizer: {
      id: '2',
      name: 'Arjun Patel',
      email: 'arjun.patel@outlook.com',
      company: 'Tesla',
      position: 'Hardware Engineer'
    },
    attendees: 12,
    maxAttendees: 20,
    isUpcoming: true
  },
  {
    id: '3',
    title: 'Alumni Talk: Consulting Career Path',
    type: 'visit',
    date: '2024-02-22',
    time: '2:00 PM',
    venue: 'Main Auditorium, JIMS',
    description: 'Insights into management consulting and how to prepare for consulting roles.',
    organizer: {
      id: '3',
      name: 'Sneha Reddy',
      email: 'sneha.reddy@yahoo.com',
      company: 'McKinsey & Company',
      position: 'Management Consultant'
    },
    attendees: 45,
    maxAttendees: 100,
    isUpcoming: true
  },
  {
    id: '4',
    title: 'Cultural Night: Stories & Music',
    type: 'cultural',
    date: '2024-02-25',
    time: '6:00 PM',
    venue: 'JIMS Cultural Hall',
    description: 'An evening of music, storytelling, and cultural performances by our talented alumni.',
    organizer: {
      id: '4',
      name: 'Meera Joshi',
      email: 'meera.joshi@outlook.com',
      company: 'Unilever',
      position: 'Brand Manager'
    },
    attendees: 75,
    maxAttendees: 150,
    isUpcoming: true
  },
  {
    id: '5',
    title: 'AI & Future of Work Webinar',
    type: 'webinar',
    date: '2024-02-28',
    time: '7:00 PM',
    venue: 'Virtual Event (Zoom)',
    description: 'Deep dive into how AI is transforming industries and what it means for career growth.',
    organizer: {
      id: '5',
      name: 'Aditya Sharma',
      email: 'aditya.sharma@hotmail.com',
      company: 'OpenAI',
      position: 'AI Research Engineer'
    },
    attendees: 120,
    maxAttendees: 200,
    isUpcoming: true
  }
];

// @desc    Get all events
// @route   GET /api/alumni/events
// @access  Private
export const getEvents = async (req, res) => {
  try {
    const { type, upcoming } = req.query;
    
    let events = [...mockEvents];
    
    // Filter by type if provided
    if (type && type !== 'all') {
      events = events.filter(event => event.type === type);
    }
    
    // Filter by upcoming status if provided
    if (upcoming === 'true') {
      events = events.filter(event => event.isUpcoming);
    } else if (upcoming === 'false') {
      events = events.filter(event => !event.isUpcoming);
    }
    
    res.status(200).json({
      success: true,
      data: {
        events,
        total: events.length
      }
    });

  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    Get single event by ID
// @route   GET /api/alumni/events/:id
// @access  Private
export const getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const event = mockEvents.find(e => e.id === id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        event
      }
    });

  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    RSVP to an event
// @route   POST /api/alumni/events/:id/rsvp
// @access  Private
export const rsvpEvent = async (req, res) => {
  try {
    const { id } = req.params;
    
    const event = mockEvents.find(e => e.id === id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    if (event.attendees >= event.maxAttendees) {
      return res.status(400).json({
        success: false,
        message: 'Event is fully booked'
      });
    }
    
    // In a real app, you would update the database here
    // For now, we'll just return a success message
    res.status(200).json({
      success: true,
      message: 'Successfully RSVPed to the event',
      data: {
        eventId: id,
        userId: req.user.id,
        rsvpStatus: 'confirmed'
      }
    });

  } catch (error) {
    console.error('RSVP event error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
