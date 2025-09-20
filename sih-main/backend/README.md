# GradsGrid Backend

Express.js backend server for the GradsGrid platform with MVC architecture.

## Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   └── authController.js  # Authentication logic
├── middleware/
│   └── authMiddleware.js  # JWT authentication
├── models/
│   └── User.js           # User schema
├── routes/
│   └── authRoutes.js     # Authentication routes
├── server.js             # Entry point
├── package.json
└── README.md
```

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment variables:**
   Create a `.env` file in the backend directory with:
   ```env
   MONGO_URI=mongodb+srv://karmanaroramca24s1_db_user:QmH3AYG4cNXPpZpe@database.emdj4rn.mongodb.net/gradsgrid?retryWrites=true&w=majority&appName=database
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRES=7d
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Start production server:**
   ```bash
   npm start
   ```

## API Endpoints

### Authentication Routes
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile (Protected)

### General Routes
- `GET /api/health` - Health check
- `GET /api` - API information

## Request/Response Examples

### Signup
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Profile (Protected)
```bash
GET /api/auth/me
Authorization: Bearer <jwt_token>
```

## Database

Connected to MongoDB Atlas cluster: `database.emdj4rn.mongodb.net`
Database name: `gradsgrid`

## Features

- ✅ MVC Architecture
- ✅ JWT Authentication
- ✅ Password Hashing (bcrypt)
- ✅ Input Validation
- ✅ Error Handling
- ✅ CORS Configuration
- ✅ Environment Variables
- ✅ Auto-restart (nodemon)

## Development

The server runs on `http://localhost:5000` by default.
Use `nodemon` for auto-restart during development.
