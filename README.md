# BARA - Emergency Response & Disaster Risk Reduction

A modern, responsive emergency response and disaster risk reduction web application built for the Cebu Hackathon.

## Features

- **Clean Login Interface**: Minimal and user-friendly authentication
- **Responsive Dashboard**: Modern layout that works on all devices
- **Mobile-First Design**: Optimized for both desktop and mobile experiences
- **Secure Authentication**: Token-based authentication system

## Quick Start

1. Clone or download this repository
2. Open a terminal in the project directory
3. Install dependencies (if needed):

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open your browser to `http://localhost:3000`

## Default Login Credentials

- **Email**: `adminreact@gmail.com`
- **Password**: `password123`

## Project Structure

```text
cebu-hackathon/
├── index.html              # Main HTML file
├── package.json            # Project configuration
├── src/
│   ├── index.js           # Application entry point
│   ├── components/        # UI Components
│   │   ├── Login.js       # Login form component
│   │   └── Dashboard.js   # Dashboard layout component
│   ├── styles/            # CSS Stylesheets
│   │   ├── main.css       # Main styles
│   │   └── main-new.css   # Dashboard-specific styles
│   └── utils/             # Utility modules
│       ├── auth.js        # Authentication utilities
│       ├── logger.js      # Logging utilities
│       └── api.js         # API utilities
└── public/                # Static assets
    └── favicon.ico.md
```

## Technology Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: CSS3 with Flexbox/Grid
- **Authentication**: Local storage based token system
- **Build Tools**: NPM scripts for development and production

## Development

- `npm run dev` - Start development server with live reload
- `npm run start` - Start production server
- `npm run build` - Build for production
- `npm run lint` - Run code linting

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

---

**BARA (Barangay AI Response Assistant)** - Empowering communities with AI-driven solutions.