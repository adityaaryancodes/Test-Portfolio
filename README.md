# Business Portfolio Website

A modern, responsive business portfolio website built with React and CSS3. Showcase your company's services, projects, and connect with potential clients.

## 🚀 Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean and professional design with smooth animations
- **Multiple Sections**:
  - Hero section with call-to-action buttons
  - Services showcase with 6 different service categories
  - Portfolio/Projects section with filtering capabilities
  - About section with company statistics
  - Contact form for client inquiries
  - Footer with company information and social links

- **Smooth Navigation**: Sticky navbar with smooth scrolling
- **Interactive Elements**: Hover effects, animations, and form validation
- **Mobile Menu**: Responsive hamburger menu for mobile devices

## 📋 Project Structure

```
business-portfolio/
├── frontend/
│   ├── index.html
│   ├── src/
│   │   ├── index.js
│   │   ├── App.js
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Hero.js
│   │   │   ├── Services.js
│   │   │   ├── Portfolio.js
│   │   │   ├── About.js
│   │   │   ├── Contact.js
│   │   │   └── Footer.js
│   │   └── styles/
│   │       ├── index.css
│   │       ├── App.css
│   │       ├── Navbar.css
│   │       ├── Hero.css
│   │       ├── Services.css
│   │       ├── Portfolio.css
│   │       ├── About.css
│   │       ├── Contact.css
│   │       └── Footer.css
├── package.json
└── README.md
```

## 🛠️ Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd business-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## 🎯 Usage

### Start Development Server
```bash
npm start
```
The application will open at `http://localhost:3000` in your default browser.

### Build for Production
```bash
npm build
```
Creates an optimized production build in the `build/` directory.

### Run Tests
```bash
npm test
```
Launches the test runner in interactive watch mode.

## 🎨 Customization

### Update Company Information
Edit the component files in `frontend/src/components/` to customize:
- Company name and logo in `Navbar.js`
- Services offered in `Services.js`
- Portfolio/projects in `Portfolio.js`
- Company details in `About.js`
- Contact information in `Contact.js` and `Footer.js`

### Change Colors
Modify the CSS variables in `frontend/src/styles/index.css`:
```css
:root {
  --primary-color: #0066ff;
  --secondary-color: #00d4ff;
  --text-color: #333;
  --bg-color: #f8f9fa;
  /* ... other variables */
}
```

### Update Styling
All component styles are located in the `frontend/src/styles/` directory. Each component has its own CSS file for easy customization.

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints at:
- Desktop: 1024px and above
- Tablet: 768px to 1023px
- Mobile: Below 768px

## 🔗 Sections

### Navbar
- Sticky navigation with smooth scrolling
- Mobile hamburger menu
- Logo and navigation links
- CTA button

### Hero Section
- Eye-catching heading
- Subtitle and description
- Primary and secondary action buttons
- Animated background illustrations

### Services
- Grid of 6 services
- Icons and descriptions
- Hover animations
- Staggered animations on load

### Portfolio
- Filterable project grid (All, Web, Mobile)
- Project cards with images, descriptions, and tech stack
- Interactive filter buttons
- Smooth transitions

### About
- Company mission and description
- Feature list with checkmarks
- Statistics cards showing company achievements
- Two-column responsive layout

### Contact
- Multiple contact information cards
- Functional contact form
- Form validation
- Success message on submission

### Footer
- Company information links
- Service links
- Quick navigation
- Social media links
- Copyright and policies

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and use this template for your business portfolio!

## 📧 Contact

For questions or support, please contact through the portfolio contact form.

---

Built with ❤️ using React and CSS3
