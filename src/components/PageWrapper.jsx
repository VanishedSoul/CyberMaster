"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Loader from "./Loader";

export default function PageWrapper({ children }) {
  const [loading, setLoading] = useState(true);

  // We pass this function to the Loader component.
  // It triggers when the counter hits 100%.
  const handleLoadingComplete = () => {
    // Small delay to ensure 100% is seen before animating out
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onComplete={handleLoadingComplete} />}
      </AnimatePresence>
      
      {/* We hide the scrollbar while loading to prevent user from scrolling
        before the page is ready.
      */}
      <div className={loading ? "h-screen overflow-hidden" : ""}>
        {children}
      </div>
    </>
  );
}