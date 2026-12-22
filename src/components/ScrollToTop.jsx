import { useEffect, useState } from "react";

// Floating button, bottom right: appears once the user has scrolled down
// and brings them back to the top of the page.
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      title="Back to top"
      className={`group fixed md:bottom-8 md:right-8 bottom-5 right-5 z-[100] md:size-14 size-12 rounded-full flex-center border border-black-50 bg-black-200 text-white-50 shadow-lg cursor-pointer transition-all duration-500 hover:bg-white-50 hover:text-black ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-5 pointer-events-none"
      }`}
    >
      <svg
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className="md:size-6 size-5 transition-transform duration-500 group-hover:-translate-y-1"
      >
        <path
          d="M9 15V3M9 3L3.5 8.5M9 3l5.5 5.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
};

export default ScrollToTop;
