# Gatherly — Discover Events. Create Experiences.

<p align="center">
  <a href="https://gatherly-event-platform-nine.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-Visit%20Gatherly-087f5b?style=for-the-badge&logo=vercel&logoColor=white" alt="Visit Gatherly Live Demo" />
  </a>
  <a href="https://github.com/ibnumohammed99/gatherly-event-platform">
    <img src="https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
</p>

A modern, responsive event discovery and management platform designed to bring people together through meaningful experiences.

Gatherly allows users to explore events, search by keywords, filter by category, view event details, and create and manage their own events through a clean and intuitive interface.

Built with React and Vite, Gatherly focuses on usability, responsive design, and a consistent experience across light and dark themes.

---

## Preview

### Light Mode

**Homepage**

![Gatherly Homepage - Light Mode](./screenshots/home-light.png)

**Event Discovery**

![Gatherly Event Discovery - Light Mode](./screenshots/discover-light.png)

### Dark Mode

**Homepage**

![Gatherly Homepage - Dark Mode](./screenshots/home-dark.png)

**Event Discovery**

![Gatherly Event Discovery - Dark Mode](./screenshots/discover-dark.png)

---

## Features

### Event Discovery

- Browse available events through an organized event listing.
- Search events by title, location, or category.
- Filter events using category-based filters.
- View event information through dedicated detail pages.

### Event Management

- Create events using an interactive form.
- Validate event information before submission.
- Select from predefined event categories.
- Create custom categories when selecting "Other".
- Delete events created by the user.
- Persist event data using browser `localStorage`.

### User Interface

- Clean and modern interface.
- Light and dark theme support.
- Theme preference persists across page refreshes.
- Responsive layouts for desktop, tablet, and mobile.
- Consistent navigation and shared page layouts.
- Interactive components with Lucide icons.

### Application Structure

- Client-side routing with React Router.
- Reusable React components.
- Separated event data and service logic.
- Custom React hooks for event-related functionality.
- Organized CSS stylesheets.

---

## Technology Stack

| Technology              | Purpose                                         |
| ----------------------- | ----------------------------------------------- |
| React 19                | User interface development                      |
| Vite 8                  | Development server and build tooling            |
| React Router 7          | Client-side routing                             |
| Lucide React            | Icons                                           |
| CSS3                    | Styling, layouts, responsive design, and themes |
| Browser `localStorage`  | Client-side event persistence                   |
| JavaScript (ES Modules) | Application logic                               |

---

## Project Structure

```text
gatherly-event-platform/
│
├── screenshots/
│   ├── home-light.png
│   ├── discover-light.png
│   ├── home-dark.png
│   └── discover-dark.png
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── events/
│   │   │   └── EventCard.jsx
│   │   └── layout/
│   │       ├── Footer.jsx
│   │       ├── Navbar.jsx
│   │       └── PageLayout.jsx
│   │
│   ├── data/
│   │   └── events.js
│   │
│   ├── hooks/
│   │   └── useEvents.js
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── CreateEvent.jsx
│   │   ├── EventDetails.jsx
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   │
│   ├── services/
│   │   └── eventService.js
│   │
│   ├── styles/
│   │   ├── about.css
│   │   ├── create-event.css
│   │   ├── event-details.css
│   │   ├── events.css
│   │   ├── global.css
│   │   ├── home.css
│   │   ├── layout.css
│   │   └── variables.css
│   │
│   ├── utils/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## Getting Started

Follow these instructions to run Gatherly locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone https://github.com/ibnumohammed99/gatherly-event-platform.git
```

### 2. Navigate to the project directory

```bash
cd gatherly-event-platform
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access Gatherly.

### 5. Build for production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Application Pages

| Page          | Description                                          |
| ------------- | ---------------------------------------------------- |
| Discover      | Explore, search, and filter available events.        |
| Event Details | View detailed information about an individual event. |
| Create Event  | Create new events and define custom categories.      |
| About         | Learn about Gatherly and its purpose.                |
| Not Found     | Handles undefined application routes.                |

---

## Data Persistence

Gatherly currently uses the browser's `localStorage` to store event information.

This allows created events and theme preferences to remain available after refreshing the browser.

**Note:** Event data is stored locally in the browser. It is not synchronized across devices or users, and clearing browser storage may remove locally saved events.

---

## Future Improvements

Potential improvements for future versions include:

- Backend integration and database persistence.
- User authentication and account management.
- Event registration and attendee management.
- Event ownership and authorization.
- Advanced event discovery and filtering.
- Event image uploads.
- Improved event management dashboard.

---

## Author

**Miftahudin Mohammed**

Computer Science and Engineering Student | Full-Stack Development Enthusiast

Built with a focus on clean architecture, practical functionality, and thoughtful user experience.

---

## License

This project is developed as part of a web development learning and portfolio project.
