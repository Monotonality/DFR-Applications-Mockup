# DFR Applications Mockup

A proof-of-concept website for Dallas Formula Racing (DFR) - UT Dallas's student-led motorsport engineering team. This project includes a landing page, informational pages, and a comprehensive application form for potential team members.

## Quick Start

### Prerequisites
- Python 3.x (for local server)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Launch Instructions

1. **Clone or download the repository**
   ```
   git clone [repository-url]
   cd DFR-Applications-Mockup
   ```

2. **Start the local server**
   ```
   python -m http.server 8000
   ```

3. **Open in browser**
   Navigate to: `http://localhost:8000`

4. **View the application form**
   Navigate to: `http://localhost:8000/src/pages/application.html`

## File Structure

```
DFR-Applications-Mockup/
├── index.html                          # Main landing page
├── DFRSummary.md                       # DFR team information
├── README.md                           # This file
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── DRFavicon.png          # DFR favicon
│   ├── pages/
│   │   └── application.html           # Multi-step application form
│   ├── scripts/
│   │   ├── main.js                    # Landing page JavaScript
│   │   └── application.js             # Application form JavaScript
│   └── styles/
│       ├── colors.css                 # DFR color scheme variables
│       ├── main.css                   # Landing page styles
│       └── application.css            # Application form styles
```

## Features

### Landing Page (`index.html`)
- Responsive navigation with DFR branding
- Hero section with call-to-action
- About section highlighting team achievements
- Statistics showcasing team size and experience
- Team member profiles
- Car showcase section
- Contact information and footer

### Application Form (`src/pages/application.html`)
- Multi-step form with progress tracking
- Four comprehensive steps:
  1. **Personal Information**: Name, contact, academic details
  2. **Team Preferences**: Primary team selection, secondary interests
  3. **Experience & Skills**: Technical skills, projects, background
  4. **Review & Submit**: Form review with agreement checkboxes
- Interactive team selection cards
- Form validation and error handling
- Responsive design for all devices

### Design System
- **Color Scheme**: DFR school colors (jet, black olive, sea green, bronze, baby powder)
- **Typography**: Inter font family for modern, clean appearance
- **Components**: Consistent button styles, form elements, and interactive cards
- **Responsive**: Mobile-first design approach

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with custom properties and flexbox/grid
- **JavaScript**: Form handling, validation, and interactive elements
- **Font Awesome**: Icons for team sections and UI elements
- **Google Fonts**: Inter font family

### Key Features
- **Progressive Enhancement**: Works without JavaScript for basic functionality
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Performance**: Optimized images and efficient CSS
- **Cross-browser**: Compatible with modern browsers

## DFR Team Information

Dallas Formula Racing is UT Dallas's Formula SAE team, competing in the annual Formula SAE competition. The team designs, builds, and races a small-scale formula-style racing car against other universities worldwide.

### Team Structure
- **Aerodynamics**: Air flow optimization and downforce generation
- **Chassis**: Vehicle structure and safety systems
- **Drivetrain**: Engine, transmission, and power delivery
- **Electrical**: Electronics, sensors, and data acquisition
- **Suspension**: Wheel geometry and handling characteristics
- **Business**: Sponsorship, marketing, and team management

## Development Notes

### Color Variables
The project uses CSS custom properties for consistent theming:
- Primary colors: Jet (#2d2d2a), Black Olive (#353831), Sea Green (#51906a)
- Accent colors: Bronze (#d48735), Baby Powder (#f1f5f2)
- Semantic assignments for backgrounds, text, and interactive elements

### Form Validation
- Client-side validation for required fields
- Email format validation
- Team selection requirements
- Real-time error messaging

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements

Potential improvements for production deployment:
- Backend integration for form submission
- Database storage for applications
- Admin panel for application review
- Email notifications
- File upload capabilities
- Advanced form analytics

## Contact

For questions about this mockup or Dallas Formula Racing:
- Email: dfr@utdallas.edu
- Location: University of Texas at Dallas, Richardson, TX 75080

---

*This is a proof-of-concept website created for demonstration purposes. The application form currently simulates submission and does not store data.*
