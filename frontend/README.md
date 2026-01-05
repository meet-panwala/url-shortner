# URL Shortener - React Frontend

Modern React frontend for the URL Shortener application.

## Features

- 🎨 Modern, beautiful UI with gradient design
- 🔐 User authentication (Signup & Login)
- 🔗 URL shortening functionality
- 📊 View all your shortened URLs with click analytics
- 📱 Responsive design

## Getting Started

### Prerequisites

- Node.js installed
- Backend server running on port 8003

### Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (Vite default port).

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Signup.jsx      # Signup page
│   │   ├── Login.jsx        # Login page
│   │   └── Homepage.jsx     # Main homepage with URL shortening
│   ├── utils/
│   │   └── api.js           # API utility functions
│   ├── App.jsx              # Main app component with routing
│   ├── App.css              # Main styles
│   └── main.jsx             # Entry point
└── vite.config.js           # Vite configuration with proxy
```

## API Integration

The frontend communicates with the backend API running on `http://localhost:8003`. The Vite proxy is configured to forward `/api/*` requests to the backend.

## Notes

- Make sure the backend server is running before starting the frontend
- Cookies are used for authentication (withCredentials: true)
- The app automatically redirects to login if not authenticated