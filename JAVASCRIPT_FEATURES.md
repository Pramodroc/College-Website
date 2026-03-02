## JavaScript Features Added

### Files Created:
1. **main.js** - Common functionality for all pages
2. **form-validation.js** - Form validation for registration page

---

## Features

### main.js
This file is loaded on all pages and provides:

- **Smooth Navigation**: Smooth scrolling when clicking anchor links
- **Active Navigation Link Detection**: Automatically highlights the current page in navigation menu
- **Mobile Menu Support**: Ready for hamburger menu implementation with toggle functionality
- **Notification System**: `showMessage()` function for displaying success/error messages
- **Animated Notifications**: Messages slide in and out smoothly

### form-validation.js
This file is loaded only on the registration page (index.html) and provides:

- **Form Validation**: Validates all form fields before submission
  - Name: Minimum 3 characters
  - Email: Valid email format
  - Password: Minimum 6 characters
  - Phone: Valid Indian phone number (10 digits)
  - Department: Required field selection

- **Real-time Validation: Validates fields on *blur* event with visual feedback
  - Green border: Valid input
  - Red border: Invalid input
  - Error message display

- **Success Handling**
  - Shows success message on valid submission
  - Clears form data automatically
  - Logs form data to console

- **User-Friendly Error Messages**: Clear, specific error messages for each validation failure

---

## How to Use

### For Form Validation
The form validation is automatic! Just fill out the registration form and click "Register":
- Invalid inputs will show error messages
- All fields are required
- Phone number must be a valid Indian number (6-9 followed by 9 digits)
- Password must be at least 6 characters

### For Navigation
- Click any link in the navigation menu - it automatically highlights the current page
- Click anchor links (like #exams) for smooth scrolling
- Mobile menu toggle is ready if you add a hamburger menu button with class `menu-toggle`

### For Custom Messages
In your own code, use:
```javascript
showMessage('Your message here', 'success'); // success, error, or info
```

---

## JavaScript Structure

```
main.js (all pages)
├── DOMContentLoaded event
├── Smooth scroll functionality
├── Active link highlighting
├── Mobile menu toggle
└── showMessage() utility function

form-validation.js (index.html only)
├── Form submission validation
├── Individual field validation
├── Real-time blur event validation
├── Visual feedback styling
└── Error message display
```

---

## Customization Tips

1. **Change validation rules**: Edit the validation logic in `form-validation.js`
2. **Change message styling**: Modify the `cssText` properties in both files
3. **Add animations**: Extend the `@keyframes` CSS in either file
4. **Add more fields**: Duplicate validation patterns for new form inputs

---

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires ES6 JavaScript support
- No external dependencies required

---

## Notes

- All JavaScript is vanilla (no jQuery or frameworks required)
- Form data is validated client-side - remember to add server-side validation too
- Mobile menu functionality is built in, just add a hamburger button with class `menu-toggle`
