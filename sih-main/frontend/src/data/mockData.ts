// Mock data for the alumni platform

export interface Alumni {
  id: string;
  name: string;
  email: string;
  batch: string;
  course: string;
  company: string;
  role: string;
  location: string;
  skills: string[];
  linkedin?: string;
  github?: string;
  portfolio?: string;
  avatar: string;
  isStarStudent?: boolean;
  mentorshipAvailable?: boolean;
}

export interface Event {
  id: string;
  title: string;
  type: 'coffee' | 'interview' | 'visit' | 'cultural' | 'webinar';
  date: string;
  time: string;
  venue: string;
  description: string;
  alumni: Alumni;
  attendees: number;
  maxAttendees: number;
  isRSVPed?: boolean;
  isPastEvent?: boolean;
  eventImage?: string;
}

export interface Ambassador {
  id: string;
  name: string;
  role: string;
  type: 'campus' | 'alumni';
  email: string;
  linkedin: string;
  portfolio?: string;
  avatar: string;
  department?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// Mock Alumni Data
export const mockAlumni: Alumni[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya.sharma@gmail.com',
    batch: '2019',
    course: 'Computer Science',
    company: 'Google',
    role: 'Senior Software Engineer',
    location: 'Bangalore',
    skills: ['React', 'Node.js', 'Python', 'Machine Learning'],
    linkedin: 'https://linkedin.com/in/priyasharma',
    github: 'https://github.com/priyasharma',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b829?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: true,
  },
  {
    id: '2',
    name: 'Arjun Patel',
    email: 'arjun.patel@outlook.com',
    batch: '2018',
    course: 'Electronics Engineering',
    company: 'Tesla',
    role: 'Hardware Engineer',
    location: 'San Francisco',
    skills: ['Hardware Design', 'IoT', 'Embedded Systems'],
    linkedin: 'https://linkedin.com/in/arjunpatel',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: true,
  },
  {
    id: '3',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@yahoo.com',
    batch: '2020',
    course: 'Business Administration',
    company: 'McKinsey & Company',
    role: 'Management Consultant',
    location: 'Mumbai',
    skills: ['Strategy', 'Analytics', 'Leadership', 'Finance'],
    linkedin: 'https://linkedin.com/in/snehareddy',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: true,
  },
  {
    id: '4',
    name: 'Rahul Kumar',
    email: 'rahul.kumar@gmail.com',
    batch: '2017',
    course: 'Mechanical Engineering',
    company: 'SpaceX',
    role: 'Aerospace Engineer',
    location: 'Los Angeles',
    skills: ['CAD', 'Aerospace', 'Project Management'],
    linkedin: 'https://linkedin.com/in/rahulkumar',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: false,
  },
  {
    id: '5',
    name: 'Ananya Singh',
    email: 'ananya.singh@hotmail.com',
    batch: '2021',
    course: 'Data Science',
    company: 'Netflix',
    role: 'Data Scientist',
    location: 'San Jose',
    skills: ['Python', 'SQL', 'Machine Learning', 'Statistics'],
    linkedin: 'https://linkedin.com/in/ananyasingh',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: true,
  },
  {
    id: '6',
    name: 'Karthik Menon',
    email: 'karthik.menon@gmail.com',
    batch: '2016',
    course: 'Computer Science',
    company: 'Microsoft',
    role: 'Principal Software Engineer',
    location: 'Seattle',
    skills: ['Azure', 'C#', '.NET', 'Cloud Architecture'],
    linkedin: 'https://linkedin.com/in/karthikmenon',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: true,
  },
  {
    id: '7',
    name: 'Meera Joshi',
    email: 'meera.joshi@outlook.com',
    batch: '2019',
    course: 'Marketing',
    company: 'Unilever',
    role: 'Brand Manager',
    location: 'London',
    skills: ['Brand Strategy', 'Digital Marketing', 'Consumer Insights'],
    linkedin: 'https://linkedin.com/in/meerajoshi',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: true,
  },
  {
    id: '8',
    name: 'Rohan Gupta',
    email: 'rohan.gupta@yahoo.com',
    batch: '2018',
    course: 'Finance',
    company: 'Goldman Sachs',
    role: 'Investment Banker',
    location: 'New York',
    skills: ['Financial Modeling', 'Valuation', 'M&A', 'Capital Markets'],
    linkedin: 'https://linkedin.com/in/rohangupta',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: true,
  },
  {
    id: '9',
    name: 'Deepika Nair',
    email: 'deepika.nair@gmail.com',
    batch: '2020',
    course: 'Biotechnology',
    company: 'Moderna',
    role: 'Research Scientist',
    location: 'Cambridge',
    skills: ['Molecular Biology', 'Vaccine Development', 'Clinical Research'],
    linkedin: 'https://linkedin.com/in/deepikanair',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: true,
  },
  {
    id: '10',
    name: 'Aditya Sharma',
    email: 'aditya.sharma@hotmail.com',
    batch: '2017',
    course: 'Artificial Intelligence',
    company: 'OpenAI',
    role: 'AI Research Engineer',
    location: 'San Francisco',
    skills: ['Deep Learning', 'NLP', 'Computer Vision', 'PyTorch'],
    linkedin: 'https://linkedin.com/in/adityasharma',
    github: 'https://github.com/adityasharma',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
    isStarStudent: true,
    mentorshipAvailable: true,
  },
];

// Mock Events Data
export const mockEvents: Event[] = [
  // Upcoming Events
  {
    id: '1',
    title: 'Coffee Chat: Career in Tech',
    type: 'coffee',
    date: '2024-02-15',
    time: '3:00 PM',
    venue: 'Cafe Coffee Day, Connaught Place',
    description: 'Informal discussion about breaking into the tech industry and career growth strategies.',
    alumni: mockAlumni[0],
    attendees: 8,
    maxAttendees: 15,
  },
  {
    id: '2',
    title: 'Mock Interview Session',
    type: 'interview',
    date: '2024-02-18',
    time: '10:00 AM',
    venue: 'JIMS Rohini Campus',
    description: 'Practice interviews for final year students with industry professionals.',
    alumni: mockAlumni[1],
    attendees: 12,
    maxAttendees: 20,
  },
  {
    id: '3',
    title: 'Alumni Talk: Consulting Career Path',
    type: 'visit',
    date: '2024-02-22',
    time: '2:00 PM',
    venue: 'Main Auditorium, JIMS',
    description: 'Insights into management consulting and how to prepare for consulting roles.',
    alumni: mockAlumni[2],
    attendees: 45,
    maxAttendees: 100,
  },
  {
    id: '4',
    title: 'Cultural Night: Stories & Music',
    type: 'cultural',
    date: '2024-02-25',
    time: '6:00 PM',
    venue: 'JIMS Cultural Hall',
    description: 'An evening of music, storytelling, and cultural performances by our talented alumni.',
    alumni: mockAlumni[6],
    attendees: 75,
    maxAttendees: 150,
  },
  {
    id: '5',
    title: 'AI & Future of Work Webinar',
    type: 'webinar',
    date: '2024-02-28',
    time: '7:00 PM',
    venue: 'Virtual Event (Zoom)',
    description: 'Deep dive into how AI is transforming industries and what it means for career growth.',
    alumni: mockAlumni[9],
    attendees: 120,
    maxAttendees: 200,
  },
  {
    id: '6',
    title: 'Finance Career Coffee Chat',
    type: 'coffee',
    date: '2024-03-05',
    time: '4:00 PM',
    venue: 'Starbucks, CP',
    description: 'Casual conversation about breaking into investment banking and finance careers.',
    alumni: mockAlumni[7],
    attendees: 15,
    maxAttendees: 25,
  },
  // Past Events
  {
    id: '7',
    title: 'Tech Innovation Summit 2023',
    type: 'visit',
    date: '2023-12-10',
    time: '9:00 AM',
    venue: 'JIMS Main Auditorium',
    description: 'A full-day summit featuring tech leaders sharing insights on innovation and entrepreneurship.',
    alumni: mockAlumni[0],
    attendees: 200,
    maxAttendees: 200,
    isPastEvent: true,
    eventImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop',
  },
  {
    id: '8',
    title: 'Alumni Homecoming 2023',
    type: 'cultural',
    date: '2023-11-15',
    time: '5:00 PM',
    venue: 'JIMS Campus Grounds',
    description: 'Annual homecoming event with dinner, networking, and nostalgia.',
    alumni: mockAlumni[3],
    attendees: 350,
    maxAttendees: 350,
    isPastEvent: true,
    eventImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=400&fit=crop',
  },
  {
    id: '9',
    title: 'Startup Pitch Night',
    type: 'interview',
    date: '2023-10-20',
    time: '6:00 PM',
    venue: 'Innovation Hub, JIMS',
    description: 'Students pitched their startup ideas to successful alumni investors.',
    alumni: mockAlumni[5],
    attendees: 80,
    maxAttendees: 80,
    isPastEvent: true,
    eventImage: 'https://images.unsplash.com/photo-1559223607-a43c990c692e?w=800&h=400&fit=crop',
  },
  {
    id: '10',
    title: 'Career Guidance Workshop',
    type: 'webinar',
    date: '2023-09-25',
    time: '3:00 PM',
    venue: 'Virtual Event',
    description: 'Comprehensive workshop on resume building, interview prep, and career planning.',
    alumni: mockAlumni[8],
    attendees: 150,
    maxAttendees: 150,
    isPastEvent: true,
    eventImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop',
  },
];

// Mock Ambassadors Data
export const mockAmbassadors: Ambassador[] = [
  // Campus Ambassadors
  {
    id: '1',
    name: 'Kavya Mehta',
    role: 'Student Council President',
    type: 'campus',
    email: 'kavya.mehta@student.jims.edu',
    linkedin: 'https://linkedin.com/in/kavyamehta',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face',
    department: 'Computer Science',
  },
  {
    id: '3',
    name: 'Aarav Singh',
    role: 'Student Ambassador',
    type: 'campus',
    email: 'aarav.singh@student.jims.edu',
    linkedin: 'https://linkedin.com/in/aaravsingh',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop&crop=face',
    department: 'Business Administration',
  },
  {
    id: '4',
    name: 'Rhea Sharma',
    role: 'Cultural Head',
    type: 'campus',
    email: 'rhea.sharma@student.jims.edu',
    linkedin: 'https://linkedin.com/in/rheasharma',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b829?w=400&h=400&fit=crop&crop=face',
    department: 'Marketing',
  },
  {
    id: '5',
    name: 'Aryan Patel',
    role: 'Tech Lead',
    type: 'campus',
    email: 'aryan.patel@student.jims.edu',
    linkedin: 'https://linkedin.com/in/aryanpatel',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    department: 'Information Technology',
  },
  // Alumni Ambassadors
  {
    id: '2',
    name: 'Vikram Joshi',
    role: 'Alumni Relations Coordinator',
    type: 'alumni',
    email: 'vikram.joshi@alumni.jims.edu',
    linkedin: 'https://linkedin.com/in/vikramjoshi',
    portfolio: 'https://vikramjoshi.dev',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
  },
  {
    id: '6',
    name: 'Ishita Gupta',
    role: 'Mentorship Program Lead',
    type: 'alumni',
    email: 'ishita.gupta@alumni.jims.edu',
    linkedin: 'https://linkedin.com/in/ishitagupta',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
  },
];

// Mock FAQs Data
export const mockFAQs: FAQ[] = [
  {
    id: '1',
    question: 'How do I update my alumni profile?',
    answer: 'You can update your profile by logging into the alumni portal and navigating to the "Profile" section. Make sure to keep your contact information and current employment details up to date.',
    category: 'Profile',
  },
  {
    id: '2',
    question: 'How can I become a mentor?',
    answer: 'To become a mentor, please fill out the mentorship application form available in the "Mentorship" section. We match mentors with students based on skills, interests, and career goals.',
    category: 'Mentorship',
  },
  {
    id: '3',
    question: 'How do I RSVP for events?',
    answer: 'You can RSVP for events by visiting the "Events" page and clicking the RSVP button on any event card. You will receive a confirmation email once your registration is successful.',
    category: 'Events',
  },
  {
    id: '4',
    question: 'Can I host an event for current students?',
    answer: 'Yes! Alumni are encouraged to host events. Please contact our alumni relations team or use the "Contact" form to propose your event idea.',
    category: 'Events',
  },
  {
    id: '5',
    question: 'How do I access the alumni directory?',
    answer: 'The alumni directory is available to all verified alumni. You can search for classmates and fellow alumni by name, batch, course, or company in the "Directory" section.',
    category: 'Directory',
  },
];