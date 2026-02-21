# SkillSwap

A modern skill exchange platform built with React and Firebase Authentication.

## Features

- **Authentication**: Login, Sign Up, and Forgot Password functionality
- **Firebase Integration**: Secure email/password authentication
- **Form Validation**: Comprehensive client-side validation with error handling
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Loading States**: User-friendly loading indicators
- **Protected Routes**: Dashboard accessible only to authenticated users

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Authentication
- **Routing**: React Router v6
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd skillswap
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up Firebase:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication with Email/Password provider
   - Copy your Firebase configuration
   - Update `src/firebase.js` with your configuration

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## Firebase Setup Instructions

1. **Create Firebase Project**:
   - Visit [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project" and follow the setup wizard

2. **Enable Authentication**:
   - In your Firebase project, go to "Authentication"
   - Click "Get started"
   - Under "Sign-in method", enable "Email/Password"

3. **Get Configuration**:
   - Go to Project Settings (gear icon)
   - Under "Your apps", click the web icon (</>)
   - Register your app and copy the configuration object

4. **Update Configuration**:
   - Open `src/firebase.js`
   - Replace the placeholder configuration with your actual Firebase config

## Project Structure

```
src/
├── components/
│   ├── Auth.jsx           # Main authentication component with tabs
│   ├── LoginForm.jsx      # Login form with validation
│   ├── SignUpForm.jsx     # Sign up form with validation
│   ├── ForgotPasswordForm.jsx  # Password reset form
│   ├── Dashboard.jsx      # Protected dashboard page
│   └── ProtectedRoute.jsx # Route protection wrapper
├── contexts/
│   └── AuthContext.jsx    # Authentication context and methods
├── firebase.js            # Firebase configuration
├── App.jsx               # Main app component with routing
├── main.jsx              # App entry point
└── index.css             # Tailwind CSS imports
```

## Features Implemented

### Authentication
- **Login**: Email and password authentication with error handling
- **Sign Up**: New user registration with validation
- **Forgot Password**: Password reset email functionality
- **Logout**: Secure session termination

### Form Validation
- Email format validation
- Password minimum length (6 characters)
- Required field validation
- Password confirmation matching
- Real-time error clearing

### Error Handling
- User-friendly error messages
- Firebase error code mapping
- Loading states during authentication
- Form validation feedback

### UI/UX
- Clean, modern design with Tailwind CSS
- Responsive layout for mobile and desktop
- Tab-based authentication interface
- Loading spinners for async operations
- Smooth transitions and hover effects

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Future Enhancements

- User profile management
- Skill listing and search
- Skill exchange requests
- Chat/messaging system
- Rating and review system
- Social authentication (Google, GitHub)
- Email verification
- Two-factor authentication

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
