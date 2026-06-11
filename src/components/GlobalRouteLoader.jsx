import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageLoader from "./PageLoader";

export default function GlobalRouteLoader({ children }) {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const isProductPage = location.pathname.startsWith("/products/");

    const timeout = setTimeout(() => {
      if (location.hash && !isProductPage) {
        const el = document.querySelector(location.hash);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }

      setLoading(false);
    }, 120); // loader visible first

    return () => clearTimeout(timeout);
  }, [location.pathname, location.hash]);

  return (
    <>
      {loading && <PageLoader />}
      {children}
    </>
  );
}
