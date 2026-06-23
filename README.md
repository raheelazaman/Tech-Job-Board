# DevBoard — Tech Job Board

A modern tech job board frontend built with React + Vite.

## Features

- **Home** — Browse 11 curated tech jobs with live search and filters
- **Job Details** — Full job description, salary, responsibilities, and company info
- **Search** — Filter by title, company, skill, or location in real-time
- **Filters** — Filter by job type (Full-time) and remote/on-site
- **Login & Register** — Auth forms with validation (mock/localStorage)
- **Dashboard** — Track applications and saved roles

## Tech Stack

- React 18 + Vite
- React Router v6
- Custom CSS (dark theme, responsive)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
  components/
    Navbar.jsx       # Sticky nav with auth state
    JobCard.jsx      # Reusable job card
  pages/
    Home.jsx         # Job list with search + filters
    JobDetails.jsx   # Full job page
    Login.jsx        # Login form
    Register.jsx     # Registration form with validation
    Dashboard.jsx    # User dashboard (protected)
  mockData.js        # 11 realistic sample jobs
  App.jsx            # Router + auth state
  App.css            # All styles
```
