import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import alumniRoutes from './routes/alumniRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors({ 
  origin: ['http://localhost:8080', 'http://localhost:3000'], 
  credentials: true 
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/alumni', alumniRoutes);
app.use('/api/admin', adminRoutes);

// Debug middleware to log all requests
app.use('/api', (req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    message: 'GradsGrid API Server is running'
  });
});

// Test route for debugging
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'Test route working',
    timestamp: new Date().toISOString()
  });
});

// API info route
app.get('/api', (req, res) => {
  res.json({ 
    message: 'GradsGrid API Server',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      auth: {
        signup: 'POST /api/auth/signup',
        login: 'POST /api/auth/login',
        profile: 'GET /api/auth/me'
      },
      alumni: {
        profile: 'GET /api/alumni/profile',
        updateProfile: 'PUT /api/alumni/profile',
        publicProfile: 'GET /api/alumni/profile/:id',
        events: 'GET /api/alumni/events',
        eventById: 'GET /api/alumni/events/:id',
        rsvp: 'POST /api/alumni/events/:id/rsvp'
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false,
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    error: 'Route not found',
    path: req.originalUrl 
  });
});

// Environment variables
const PORT = Number(process.env.PORT) || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API Health: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Auth Endpoints:`);
  console.log(`   POST /api/auth/signup`);
  console.log(`   POST /api/auth/login`);
  console.log(`   GET  /api/auth/me`);
  console.log(`👥 Alumni Endpoints:`);
  console.log(`   GET  /api/alumni/profile`);
  console.log(`   PUT  /api/alumni/profile`);
  console.log(`   GET  /api/alumni/events`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...');
  process.exit(0);
});
