# Aadrila Assignment - Modern Web Application

A professional, responsive, and animated web application built with **React**, **Vite**, and **Tailwind CSS**. This project demonstrates modern UI/UX principles, including smooth animations with **GSAP**, a dynamic team carousel, and efficient routing.

## 🚀 Features

-   **Modern UI/UX**: Designed with a focus on aesthetics, utilizing gradients, shadows, and clean typography (custom fonts like Raleway).
-   **Responsive Design**: Fully responsive layout that adapts seamlessly to desktop, tablet, and mobile devices.
-   **GSAP Animations**:
    -   **Intro Animation**: A polished intro sequence where the logo scales and moves from the center to the navbar.
    -   **Scroll Animations**: Sections fade and slide in as they enter the viewport.
-   **Dynamic Components**:
    -   **Team Section**: An interactive carousel displaying team members with active state highlighting and details.
    -   **Navbar**: Sticky navigation that changes style on scroll, with a mobile-responsive menu.
-   **Routing**: Client-side routing using `react-router-dom` for navigation between Home and About Us pages.
-   **Performance Optimized**: Uses `useCallback` and optimized rendering strategies to minimize unnecessary re-renders.

## 🛠️ Technology Stack

-   **Frontend Framework**: [React](https://reactjs.org/) (v19)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v4)
-   **Animations**: [GSAP](https://greensock.com/gsap/) & `@gsap/react`
-   **Routing**: [React Router DOM](https://reactrouter.com/)
-   **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
-   **Linting**: ESLint

## 📦 Installation & Setup

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/Jitendra1419P/aadrila_assignment.git
    cd aadrila_assignment
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**:

    ```bash
    npm run dev
    # or
    yarn dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## 📂 Project Structure

```
src/
├── assets/         # Images, icons, and static assets
├── components/     # Reusable components (Navbar, Hero, TeamSection, etc.)
├── data/           # Centralized data files for contents and image exports
├── pages/          # Page components (AboutUs)
├── App.jsx         # Main application component with Intro Animation logic
├── main.jsx        # Entry point
└── index.css       # Global styles and Tailwind imports
```

## ✨ Highlights

-   **Intro Sequence**: The application features a custom GSAP animation where the logo transitions from a splash screen to the navigation bar.
-   **About Us Page**: Includes a "Vision & Mission" section with a unique layout using absolute positioning and distinct containers.
-   **Team Carousel**: A custom-built slider that centers the active member and scales neighboring items.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
