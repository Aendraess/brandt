import { Outlet, Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Layout() {
  const [showScrollIndicator, setShowScrollIndicator] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check both window scroll and main element scroll
      const windowScroll =
        window.pageYOffset || document.documentElement.scrollTop;
      const mainElement = document.getElementById("main");
      const mainScroll = mainElement?.scrollTop || 0;

      // Show indicator if scrolled down more than 50px
      setShowScrollIndicator(windowScroll > 50 || mainScroll > 50);
    };

    // Listen to both window and main element scroll
    window.addEventListener("scroll", handleScroll, { passive: true });

    const mainElement = document.getElementById("main");
    if (mainElement) {
      mainElement.addEventListener("scroll", handleScroll, { passive: true });
    }

    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (mainElement) {
        mainElement.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  const scrollToTop = () => {
    // Try scrolling both window and main element
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    const mainElement = document.getElementById("main");
    if (mainElement) {
      mainElement.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header
        id="header"
        className="w-full fixed top-0 left-0 right-0 bg-white border-b border-gray py-4 px-6 z-10 flex items-center justify-between"
      >
        <Link to="/">
          <img
            src="/brandt-logo.svg"
            alt="Brandt"
            className="h-auto w-full max-w-[140px]"
          />
        </Link>
        {showScrollIndicator && (
          <button
            onClick={scrollToTop}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-blue text-white hover:bg-dark-blue transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-110"
            aria-label="Scroll to top"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </button>
        )}
      </header>
      <div id="main" className="w-full flex-1 pt-[88px] overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}
