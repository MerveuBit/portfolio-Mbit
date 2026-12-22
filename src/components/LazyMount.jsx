import { Suspense, useEffect, useRef, useState } from "react";

// Renders its children only once the wrapper gets close to the viewport.
// Used for the 3D canvases below the fold: their code, models and WebGL
// contexts are not loaded until the visitor actually scrolls near them.
const LazyMount = ({ children, className = "w-full h-full", rootMargin = "300px" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {visible && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  );
};

export default LazyMount;
