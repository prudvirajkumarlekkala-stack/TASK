# TASK - Authentication System

A modern, responsive authentication system built with HTML, CSS, and JavaScript. Includes sign-up and login pages with form validation, password strength checking, and user persistence.

## Features

### 🔐 Authentication
- **Sign Up Page**: Create new accounts with email and password
- **Login Page**: Sign in with registered credentials
- **Form Validation**: Email format, password strength, and field validation
- **Password Strength Indicator**: Real-time feedback on password strength
- **Remember Me**: Option to save email for next login
- **Error Handling**: Clear error messages for user guidance

### 🎨 UI/UX
- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Slide transitions and fade effects
- **Password Toggle**: Show/hide password visibility
- **Success Notifications**: Modal and toast notifications
- **Social Login**: Placeholder for Google and GitHub OAuth integration

### 💾 Data Persistence
- **LocalStorage**: User data stored in browser (demo purposes)
- **Session Management**: Track logged-in users
- **Demo Accounts**: Pre-populated test accounts

## Demo Accounts

Use these credentials to test the login functionality:

```
Email: john@example.com
Password: password123

Email: jane@example.com
Password: secure456
```

## Files

- **index.html** - Main HTML structure
- **styles.css** - Complete styling and responsive design
- **script.js** - Form handling and validation logic

## Getting Started

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Test the sign-up and login functionality

## Usage

### Sign Up
1. Click "Create Account" button
2. Enter your full name, email, and password
3. Password strength indicator provides real-time feedback
4. Agree to terms and conditions
5. Click "Create Account"

### Login
1. Enter your email and password
2. Optionally check "Remember me"
3. Click "Sign In"
4. Error messages will guide you if credentials are incorrect

## Validation Rules

### Email
- Must be in valid email format (example@domain.com)
- Must be unique during sign-up

### Password
- Minimum 6 characters
- Password strength indicator:
  - **Weak**: Less than 8 characters
  - **Fair**: 8+ characters with mixed case
  - **Strong**: 8+ characters, mixed case, numbers, and special characters

### Full Name
- Minimum 2 characters required

## Customization

### Colors
Edit the gradient colors in `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Form Fields
Add or modify fields in `index.html` and corresponding validation in `script.js`

### Animations
Adjust animation timing and effects in `styles.css`

## Backend Integration

To integrate with a backend API:

1. In `script.js`, replace localStorage calls with API requests
2. Update `handleLogin()` to call your authentication endpoint
3. Update `handleSignup()` to register users via API
4. Implement token-based authentication (JWT)

Example:
```javascript
async function handleLogin(e) {
    // ... validation code ...
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    // ... handle response ...
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] OAuth integration (Google, GitHub, Facebook)
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Two-factor authentication
- [ ] User profile management
- [ ] Refresh token mechanism
- [ ] Rate limiting
- [ ] CAPTCHA integration

## Security Notes

⚠️ **Important**: This is a frontend-only demonstration. For production use:
- Never store passwords in localStorage (plain text)
- Implement proper backend authentication
- Use HTTPS for all communications
- Implement secure token storage
- Add CSRF protection
- Validate all inputs on the server
- Use bcrypt or similar for password hashing

## License

Free to use and modify for educational and personal projects.
