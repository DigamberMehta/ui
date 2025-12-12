# Professional Learning Platform

A modern, professional React web application for managing educational activities with a clean UI inspired by Coursera, Udemy, and Google Classroom.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-7.2.4-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.18-cyan)
![ShadCN](https://img.shields.io/badge/ShadCN-Latest-black)

## Features

- 📚 **Activity Management** - Browse, filter, and search through classes and assessments
- 🎯 **Smart Filtering** - Filter by type (class/assessment), status, and sort by due date
- 📱 **Responsive Design** - Seamless experience across desktop, tablet, and mobile devices
- 🌓 **Dark Mode** - Toggle between light and dark themes with persistent preference
- ✨ **Smooth Animations** - Framer Motion animations for delightful interactions
- 🎨 **Modern UI** - Professional design using ShadCN components and TailwindCSS
- 🔍 **Activity Details** - Comprehensive detail pages with tabs for overview, steps, and resources
- 📊 **User Profile** - Track completion rates, scores, and progress

## Tech Stack

- **Framework**: React 19.2.0 with Vite 7.2.4
- **Styling**: TailwindCSS 4.1.18
- **UI Components**: ShadCN UI (Button, Card, Tabs, Input, Select, Badge, Sheet, Dialog, Skeleton)
- **Routing**: React Router DOM 7.1.1
- **Animations**: Framer Motion 12.0.0
- **Icons**: Lucide React 0.469.0
- **Utilities**: clsx, tailwind-merge

## Project Structure

```
src/
├── components/
│   ├── ui/              # ShadCN UI components
│   ├── Layout/
│   │   └── AppLayout.jsx
│   ├── ActivityCard.jsx
│   ├── ActivityList.jsx
│   └── Filters.jsx
├── routes/
│   ├── Activities.jsx
│   ├── ActivityDetails.jsx
│   └── Profile.jsx
├── data/
│   └── activities.js    # Mock activity data
├── utils/
│   └── activityUtils.js # Helper functions
├── context/
│   └── ThemeContext.jsx # Dark/light mode provider
├── lib/
│   └── utils.js         # cn() utility
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn

### Steps

1. **Navigate to the project folder**

```bash
cd ui
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm run dev
```

4. **Open your browser** and navigate to `http://localhost:5173`

## Available Scripts

### Development

```bash
npm run dev
```

Starts the Vite development server with hot module replacement (HMR).

### Build

```bash
npm run build
```

Builds the production-ready application in the `dist/` folder.

### Preview

```bash
npm run preview
```

Previews the production build locally.

### Lint

```bash
npm run lint
```

Runs ESLint to check for code quality issues.

## Application Routes

- `/` - Redirects to `/activities`
- `/activities` - Activity listing page with filters and search
- `/activities/:id` - Detailed view of a single activity
- `/profile` - User profile with stats and dark mode toggle

## Key Features Explained

### Activity Listing Page (`/activities`)

- **Search**: Real-time search across activity titles, modules, and types
- **Filters**:
  - Type filter (All, Classes, Assessments)
  - Pending filter (show only not-started, in-progress, upcoming)
  - Sort options (Due Soon, Latest)
- **Responsive Layout**: Grid layout on desktop, single column on mobile
- **Activity Cards**: Display title, module, type, status badge, due date, duration/score, and action button

### Activity Details Page (`/activities/:id`)

- **Tabbed Interface**: Overview, Steps, Resources
- **Detailed Information**: Full description, learning objectives, prerequisites
- **Sidebar**: Quick access to activity type, due date, duration/score
- **Status-based CTA**: Dynamic button text (Start, Continue, Join, Review)
- **Back Navigation**: Easy return to activity list

### Profile Page (`/profile`)

- **User Information**: Avatar, name, email
- **Statistics**: Completion rate, average score, in-progress activities
- **Progress Bars**: Visual representation of progress
- **Recent Activity**: List of recently worked on activities
- **Dark Mode Toggle**: Switch between light and dark themes

### Responsive Navigation

- **Desktop**: Fixed sidebar navigation on the left
- **Mobile/Tablet**: Bottom navigation bar with icons
- **Top Bar**: Page title, search (desktop only), theme toggle, profile button
- **Mobile Menu**: Sheet component for mobile sidebar access

## Design Decisions

### TailwindCSS v4

This project uses TailwindCSS v4 with the new `@tailwindcss/vite` plugin. The configuration is handled through CSS variables in the index.css file rather than a traditional tailwind.config.js.

### ShadCN UI

ShadCN components are installed directly in the project (`src/components/ui/`) giving you full control to customize them as needed. This follows the "copy-paste" philosophy where components are owned by your codebase.

### Theme Management

Dark mode is implemented using React Context and localStorage for persistence. The theme is applied via Tailwind's `dark:` prefix classes.

### Mock Data

Activity data is stored in `src/data/activities.js`. In a production environment, this would be replaced with API calls to a backend service.

## Limitations & Future Enhancements

### Current Limitations

1. **No Backend Integration** - All data is mock data stored locally
2. **No Authentication** - User profile is static, no login system
3. **No Data Persistence** - Activity progress is not saved
4. **Limited Activity Types** - Only classes and three assessment types (quiz, assignment, discussion)
5. **No Real-time Updates** - Activities don't update automatically
6. **No File Uploads** - Assessment submissions are not functional
7. **No Search API** - Search is client-side only

### Potential Enhancements

- **Backend Integration**: Connect to a REST or GraphQL API
- **Authentication**: Add user login/registration with JWT or OAuth
- **Real-time Updates**: WebSocket integration for live activity updates
- **Rich Text Editor**: For discussion posts and assignment submissions
- **File Management**: Upload and manage assignment files
- **Notifications**: Email and in-app notifications for due dates
- **Calendar View**: Alternative view showing activities on a calendar
- **Analytics Dashboard**: Detailed insights into learning progress
- **Discussion Forums**: Full-featured discussion board for each activity
- **Video Integration**: Embed video lectures for class activities
- **Peer Review**: Allow students to review each other's work
- **Grading System**: For instructors to grade and provide feedback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Acknowledgments

- UI inspired by Coursera, Udemy, Google Classroom, and Notion
- Icons by [Lucide](https://lucide.dev/)
- UI Components by [ShadCN](https://ui.shadcn.com/)
- Styling by [TailwindCSS](https://tailwindcss.com/)

---

Built with ❤️ using React and Vite
