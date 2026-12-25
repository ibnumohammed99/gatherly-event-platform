import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";

function PageLayout() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("gatherly-theme");
    const initialTheme =
      savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";

    document.documentElement.setAttribute("data-theme", initialTheme);

    return initialTheme;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("gatherly-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <div className="app-shell">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default PageLayout;
