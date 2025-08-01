# React Authentication App

A complete authentication system built with React, Node.js, and MongoDB featuring signin and signup functionality.

## Features

- ✅ User registration and login
- ✅ JWT token-based authentication
- ✅ Protected routes
- ✅ Modern, responsive UI
- ✅ Password hashing with bcrypt
- ✅ MongoDB database integration
- ✅ Form validation
- ✅ Error handling

## Tech Stack

### Frontend
- React 19
- React Router DOM
- Axios for API calls
- Modern CSS with animations

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd practice_react
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/auth-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application

### 1. Start MongoDB
Make sure MongoDB is running on your system. If using MongoDB Atlas, update the connection string in the backend config.

### 2. Start the Backend Server
```bash
cd backend
npm start
# or for development with nodemon
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Start the Frontend Development Server
```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/signup` - Register a new user
- `POST /api/signin` - Login user
- `GET /api/profile` - Get user profile (protected)

### Request/Response Examples

#### Sign Up
```json
POST /api/signup
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Sign In
```json
POST /api/signin
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Project Structure

```
practice_react/
├── backend/
│   ├── index.js          # Main server file
│   ├── package.json      # Backend dependencies
│   └── config.env        # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SignIn.js
│   │   │   ├── SignUp.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Auth.css
│   │   │   └── Dashboard.css
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   └── App.css
│   └── package.json      # Frontend dependencies
└── README.md
```

## Features Explained

### Authentication Flow
1. User registers/signs in through the frontend forms
2. Backend validates credentials and creates/verifies user
3. JWT token is generated and sent to frontend
4. Token is stored in localStorage
5. Protected routes check for valid token
6. User can access dashboard and sign out

### Security Features
- Passwords are hashed using bcryptjs
- JWT tokens for stateless authentication
- Protected routes prevent unauthorized access
- Input validation on both frontend and backend
- CORS configured for secure cross-origin requests

### UI/UX Features
- Modern gradient design
- Responsive layout for all devices
- Smooth animations and transitions
- Loading states and error handling
- Form validation with user feedback

## Customization

### Styling
- Modify `Auth.css` and `Dashboard.css` for custom styling
- Update color schemes in the CSS variables
- Add custom animations and transitions

### Backend Configuration
- Update MongoDB connection string in `config.env`
- Change JWT secret for production
- Modify password requirements in the user schema
- Add additional user fields as needed

## Deployment

### Backend Deployment
1. Set up environment variables on your hosting platform
2. Update MongoDB connection string for production
3. Deploy to platforms like Heroku, Vercel, or AWS

### Frontend Deployment
1. Update API endpoints to point to your production backend
2. Build the project: `npm run build`
3. Deploy to platforms like Netlify, Vercel, or GitHub Pages

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in config.env
   - Verify network connectivity

2. **CORS Errors**
   - Backend CORS is configured for localhost:3000
   - Update CORS settings for production domains

3. **JWT Token Issues**
   - Check JWT_SECRET in environment variables
   - Verify token expiration settings

4. **Port Conflicts**
   - Backend runs on port 5000
   - Frontend runs on port 3000
   - Update ports in config if needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE). 