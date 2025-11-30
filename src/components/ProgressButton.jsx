// src/components/ProgressButton.jsx (debug version)
"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

export default function ProgressButton() {
  const [isVisible, setIsVisible] = useState(false);
  const progressPathRef = useRef(null);
  const wrapperRef = useRef(null);
  const pathLengthRef = useRef(0);

  const getScrollTop = () =>
    window.pageYOffset ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0;

  useEffect(() => {
    const progressPath = progressPathRef.current;

    function updatePathLength() {
      if (!progressPath) return;
      try {
        pathLengthRef.current = progressPath.getTotalLength() || 0;
      } catch (e) {
        pathLengthRef.current = 0;
      }
      progressPath.style.transition = progressPath.style.WebkitTransition = "none";
      progressPath.style.strokeDasharray = `${pathLengthRef.current} ${pathLengthRef.current}`;
      progressPath.style.strokeDashoffset = pathLengthRef.current;
      progressPath.getBoundingClientRect();
      progressPath.style.transition = progressPath.style.WebkitTransition = "stroke-dashoffset 150ms linear";
    }

    updatePathLength();

    const onResize = () => {
      updatePathLength();
      onScroll();
    };
    const onScroll = () => {
      const scrollTop = getScrollTop();
      setIsVisible(scrollTop > 100);

      const docHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      const winHeight = window.innerHeight || document.documentElement.clientHeight;
      const scrollable = Math.max(docHeight - winHeight, 1);
      const scrollPercent = Math.min(Math.max(scrollTop / scrollable, 0), 1);
      const drawLength = pathLengthRef.current * scrollPercent;
      if (progressPathRef.current && typeof pathLengthRef.current === "number") {
        progressPathRef.current.style.strokeDashoffset = pathLengthRef.current - drawLength;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // init
    onScroll();

    // debug log after mount: check presence and stacking info
    setTimeout(() => {
      try {
        const el = wrapperRef.current;
        if (!el) {
          console.warn("[ProgressButton] wrapper not found in DOM");
          return;
        }
        const rect = el.getBoundingClientRect();
        const cs = window.getComputedStyle(el);
        console.group("%c[ProgressButton] Debug Info", "color: #9ad1ff; font-weight:700;");
        console.log("visible state:", isVisible);
        console.log("bounding rect:", rect);
        console.log("computed style (visibility/opacity/display):", {
          visibility: cs.visibility,
          display: cs.display,
          opacity: cs.opacity,
          pointerEvents: cs.pointerEvents,
          transform: cs.transform,
          zIndex: cs.zIndex,
        });

        // element at center of the button
        const centerX = Math.round(rect.left + rect.width / 2);
        const centerY = Math.round(rect.top + rect.height / 2);
        const topEl = document.elementFromPoint(centerX, centerY);
        console.log("elementFromPoint at center:", topEl);
        console.log("topEl computed style:", topEl && window.getComputedStyle(topEl));

        // list transformed ancestors (could create stacking contexts)
        let p = el.parentElement;
        const transforms = [];
        while (p) {
          const pc = window.getComputedStyle(p);
          if (
            pc.transform !== "none" ||
            pc.filter !== "none" ||
            pc.willChange !== "auto" ||
            parseFloat(pc.zIndex) > 0
          ) {
            transforms.push({ tag: p.tagName, class: p.className, transform: pc.transform, filter: pc.filter, willChange: pc.willChange, zIndex: pc.zIndex });
          }
          p = p.parentElement;
        }
        console.log("potential ancestor stacking contexts:", transforms);
        console.groupEnd();
      } catch (e) {
        console.error("[ProgressButton] debug error:", e);
      }
    }, 600);
    
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [isVisible]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      id="progress-button-debug"
      ref={wrapperRef}
      role="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      // forced very high z-index for debugging; remove after you confirm visibility
      className={`fixed right-8 bottom-8 h-12 w-12 cursor-pointer rounded-full shadow-2xl transition-all duration-500 z-[2147483646]
        bg-white/5 backdrop-blur-sm border border-white/10
        hover:bg-white/10 hover:scale-110 group
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
      style={{ pointerEvents: "auto" }}
    >
      <svg className="w-full h-full p-1 -rotate-90" viewBox="0 0 100 100" aria-hidden>
        <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" className="stroke-white/10 fill-none" style={{ strokeWidth: "4px" }} />
        <path ref={progressPathRef} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" className="transition-all ease-out stroke-[#F7F7F7] fill-none" style={{ strokeWidth: "4px", strokeLinecap: "round" }} />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <ArrowUp className="text-white transition-transform duration-300 group-hover:-translate-y-1" size={20} strokeWidth={2.5} />
      </div>
    </div>
  );
}
