# Sphenis Performance Labs

Static multi-page web platform for **Sphenis Performance Labs** featuring personalized fitness programs, an interactive onboarding quiz with smart program recommendations, dynamic pricing calculators, client-side member authentication, and an administration portal.

## Project Structure

```text
sphenis-main/
├── index.html                        # Landing page (hero, programs, onboarding quiz, pricing)
├── pages/
│   ├── admin.html                    # System Administration Console
│   └── programs/
│       ├── basic.html                # Basic Program
│       ├── elite.html                # Elite Coaching (VIP multi-step application)
│       ├── family.html               # Family Fitness Plan
│       ├── fatloss.html              # Fitness & Fatloss
│       ├── performance.html          # Performance & Endurance
│       └── strength.html             # Strength & Muscle
├── css/
│   ├── styles.css                    # Global theme, layout, landing page & animations
│   ├── program.css                   # Program detail pages, tabs, modals & pricing sidebar
│   └── admin.css                     # Administration console styles
├── js/
│   ├── main.js                       # Navigation, auth session, quiz engine & preloader
│   ├── program.js                    # Workout tabs, FAQ accordion, calculator & checkout
│   └── admin.js                      # Admin console metrics, search & user management
├── assets/
│   ├── brand/                        # Brand reference PDFs
│   ├── logo/                         # Official Sphenis PNG logo variants
│   └── images/
│       ├── hero-athlete.png          # Hero & Performance banner image
│       ├── programs/                 # Program cover artwork
│       └── training/                 # Training discipline category visuals
├── .gitignore
└── README.md
```

## Features

- **Interactive Onboarding Quiz**: 5-step assessment that scores goals, pace, commitment, experience level, and desired outcomes to recommend the best-fit program.
- **Program Detail Pages**: Individual program pages with interactive workout split tabs, FAQ accordions, dynamic add-on pricing calculators, and enrollment flows.
- **Member & Admin Portal**: Client-side authentication backed by `localStorage`, plus a searchable System Console for managing enrollees, plans, and estimated monthly revenue.
- **Responsive Design**: Dark-mode athletic UI with responsive navigation and adaptive grid layouts.

## Getting Started

No build step is required. You can either open `index.html` directly in a browser or serve the directory locally:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then open `http://localhost:8000` in your browser.
