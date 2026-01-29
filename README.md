Google Homepage Clone
A fully functional, responsive Google homepage clone built with React, Vite, and modern CSS. This project replicates the Google homepage interface with interactive components and realistic styling.

https://via.placeholder.com/800x400.png?text=Google+Homepage+Clone

✨ Features
🎨 UI Components
Google Logo - Text-based with authentic colors and hover animations

Search Box - Interactive search with microphone and camera icons

Apps Menu - 9-dot grid modal with 27+ Google app icons

Header Navigation - Gmail, Images links and profile circle

Footer Section - Complete with links and environmental message

🚀 Interactive Elements
Apps Modal - Clickable 9-dot icon opens scrollable apps grid

Search Functionality - Placeholder search with hover effects

AI Mode Button - Animated button with gradient styling

Responsive Design - Mobile-first approach with breakpoints

🎯 Technical Features
React Components - Modular, reusable component architecture

CSS Animations - Smooth transitions and hover effects

Mobile Responsive - Fully responsive across all devices

Modern Tooling - Built with Vite for fast development

📁 Project Structure
text
google-project/
├── public/
│ └── index.html
├── src/
│ ├── Component/
│ │ ├── Header/
│ │ │ ├── HeaderNav/
│ │ │ │ ├── Header.jsx
│ │ │ │ └── Header.css
│ │ │ └── ...
│ │ ├── Body/
│ │ │ ├── Body.jsx
│ │ │ └── Body.css
│ │ ├── Footer/
│ │ │ ├── Footer.jsx
│ │ │ └── Footer.css
│ │ └── App-Modal/
│ │ ├── AppModal.jsx
│ │ └── AppModal.css
│ ├── App.jsx
│ ├── App.css
│ ├── main.jsx
│ └── index.css
├── package.json
├── vite.config.js
└── README.md
🛠️ Installation
Prerequisites
Node.js (v16 or higher)

npm or yarn

Setup Instructions
Clone the repository

bash
git clone https://github.com/yourusername/google-project.git
cd google-project
Install dependencies

bash
npm install

# or

yarn install
Start development server

bash
npm run dev

# or

yarn dev
Open in browser
Navigate to http://localhost:5173

🎨 Component Details
Header Component (Header.jsx)
Responsive navigation bar

Google apps menu with modal

Profile circle with user initial

Gmail and Images links

Body Component (Body.jsx)
Google logo with colored letters

Interactive search box with icons

"Google Search" and "I'm Feeling Lucky" buttons

Language selection links

AI Mode indicator

App Modal Component (AppModal.jsx)
Scrollable grid of 27+ Google apps

Color-coded icons matching Google's design

"More from Google" button

Click-outside-to-close functionality

Footer Component (Footer.jsx)
Location indicator (Nigeria)

Three-column link layout

Environmental message with leaf icon

Privacy and settings links

🎯 Styling Features
CSS Highlights
Google Color Palette: Authentic #4285f4, #ea4335, #fbbc05, #34a853

Responsive Grid: Flexbox and CSS Grid layouts

Smooth Animations: Hover effects and transitions

Scrollable Components: Custom scrollbars for app modal

Dark Mode Support: Media query based theme switching

Key CSS Classes
css
/_ Color Scheme _/
.google-blue { color: #4285f4; }
.google-red { color: #ea4335; }
.google-yellow { color: #fbbc05; }
.google-green { color: #34a853; }

/_ Components _/
.apps-icon /_ 9-dot grid icon _/
.search-box /_ Main search input _/
.app-item /_ Individual app in modal _/
.logo-text /_ Google logo with colored letters _/
📱 Responsive Breakpoints
Device Breakpoint Features
Mobile < 480px Single column layout, hidden elements
Tablet 481px - 768px Adjusted grid, smaller fonts
Desktop > 769px Full desktop experience
🚀 Deployment
Build for Production
bash
npm run build

# or

yarn build
Preview Production Build
bash
npm run preview

# or

yarn preview
Deploy to Platforms
Vercel: vercel --prod

Netlify: netlify deploy --prod

GitHub Pages: npm run deploy

🔧 Customization
Changing Colors
Edit the CSS variables in index.css:

css
:root {
--google-blue: #4285f4;
--google-red: #ea4335;
--google-yellow: #fbbc05;
--google-green: #34a853;
}
Adding More Apps
Add to the apps array in AppModal.jsx:

jsx
const apps = [
// ... existing apps
{ name: 'New App', icon: 'fas fa-icon-name' },
];
Modifying Search Behavior
Edit the search handler in Body.jsx:

jsx
const handleSearch = (query) => {
// Add custom search logic
window.location.href = `https://www.google.com/search?q=${query}`;
};
🧪 Testing
Run the test suite:

bash
npm test

# or

yarn test
📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
Google for the original design inspiration

Font Awesome for icons

React and Vite communities

All contributors and testers

🤝 Contributing
Fork the repository

Create a feature branch (git checkout -b feature/AmazingFeature)

Commit changes (git commit -m 'Add AmazingFeature')

Push to branch (git push origin feature/AmazingFeature)

Open a Pull Request

📞 Support
For support, email danssy1@gmail.com or open an issue in the GitHub repository.

Made with ❤️ by Daudu Oluwatobi

This project is for educational purposes only. Google and related marks are trademarks of Google LLC.
