# URL Shortener Application

A full-stack URL shortener application with React frontend and Node.js/Express backend.

## Project Structure

```
URL SHORTNER/
├── backend/              # Backend server (Node.js/Express)
│   ├── controller/       # Request handlers
│   ├── middleware/       # Authentication middleware
│   ├── model/            # MongoDB models
│   ├── routes/           # API routes
│   ├── service/          # Business logic (JWT auth)
│   ├── views/            # EJS templates (legacy, not used)
│   └── index.js          # Backend entry point
├── frontend/             # React frontend (Vite)
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── utils/        # API utilities
│   │   └── App.jsx       # Main app component
│   └── vite.config.js    # Vite configuration
├── .env                  # Environment variables (JWT_SECRET)
├── index.js              # Root entry point (redirects to backend)
└── package.json          # Root package.json
```

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB running on `localhost:27017`
- Ports 8003 (backend) and 5173 (frontend) available

### Installation

1. Install root dependencies:
```bash
npm install
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
cd ..
```

### Environment Setup

Create a `.env` file in the root directory:
```
JWT_SECRET=your-secret-key-change-this-to-a-random-string-in-production
```

### Running the Application

1. **Start the backend server:**
```bash
npm start
```
This will start the backend on `http://localhost:8003`

2. **Start the frontend (in a new terminal):**
```bash
cd frontend
npm run dev
```
This will start the frontend on `http://localhost:5173`

### Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:8003

## Features

- 🔐 User authentication (Signup & Login)
- 🔗 URL shortening
- 📊 View all shortened URLs with click analytics
- 🎨 Modern React UI with gradient design
- 🔒 Protected routes requiring authentication

## API Endpoints

- `POST /user/signup` - Create new user
- `POST /user/login` - User login
- `GET /url/list` - Get all URLs (requires auth)
- `POST /url` - Create short URL (requires auth)
- `GET /url/:shortid` - Redirect to original URL
- `GET /url/analytics/:shortid` - Get URL analytics

## Technology Stack

**Backend:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT for authentication
- CORS enabled

**Frontend:**
- React
- Vite
- React Router
- Axios
- Modern CSS with gradients

## Notes

- The backend serves as an API only
- Frontend communicates with backend via proxy (configured in `vite.config.js`)
- Cookies are used for authentication (httpOnly, secure in production)
- All protected routes require valid JWT token in cookies
