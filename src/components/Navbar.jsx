"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { X, Award, GraduationCap, Zap, Mail, Menu } from "lucide-react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isOpen, setIsOpen] = useState(false); 
  const [currentTime, setCurrentTime] = useState("");

  // Scroll logic: Hide navbar when scrolling down
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  // Clock logic
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentTime(timeString);
    };
    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  // Robust body scroll lock for mobile
  useEffect(() => {
    let scrollY = 0;
    if (isOpen) {
      scrollY = window.scrollY || window.pageYOffset;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflow = "hidden";
      document.body.style.width = "100%";
    } else {
      const top = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      document.body.style.width = "";
      if (top) {
        const restoredScrollY = parseInt(top || "0", 10) * -1;
        window.scrollTo(0, restoredScrollY);
      }
    }
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      document.body.style.width = "";
    };
  }, [isOpen]);

  const contentVariants = {
    visible: { opacity: 1, y: 0 },
    hidden: { opacity: 0, y: "-20px" },
  };

  const contentTransition = { duration: 0.35, ease: "easeInOut" };

  const menuItems = [
    { name: "Expertise", href: "#expertise", icon: <Award size={20} /> },
    { name: "Trainings", href: "#trainings", icon: <GraduationCap size={20} /> },
    { name: "Services", href: "#services", icon: <Zap size={20} /> },
    { name: "Contact Us", href: "#contact", icon: <Mail size={20} /> },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 flex items-center justify-between w-full px-6 py-6 bg-transparent md:items-start md:px-8">
        
        {/* --- 1. LEFT SIDE: HAMBURGER & LOGO --- */}
        {/* We grouped these together so they stay on the left */}
        <div className="z-40 flex items-center gap-4">
            
            {/* HAMBURGER BUTTON (First item on Mobile) */}
            <motion.button
                variants={contentVariants}
                animate={hidden ? "hidden" : "visible"}
                transition={contentTransition}
                onClick={() => setIsOpen(true)}
                className="block p-2 text-white md:hidden hover:text-gray-300"
                aria-label="Open menu"
            >
                <Menu size={28} />
            </motion.button>

            {/* LOGO (Second item on Mobile, First on Desktop) */}
            <motion.div
                variants={contentVariants}
                animate={hidden ? "hidden" : "visible"}
                transition={contentTransition}
                className="flex items-center gap-x-2"
            >
                <Image
                    src="/cybermaster-logo.svg"
                    alt="Cyber Master Logo"
                    width={35}
                    height={35}
                    style={{ width: "35px", height: "auto" }}
                />
                <span className="hidden md:block text-xl md:text-2xl italic font-extrabold tracking-tight text-[#F7F7F7]">
                    CYBERMASTER
                </span>
            </motion.div>
        </div>

        {/* --- 2. RIGHT SIDE: SOCIAL ICONS (Mobile Only) --- */}
        <motion.div
            variants={contentVariants}
            animate={hidden ? "hidden" : "visible"}
            transition={contentTransition}
            className="relative z-40 flex items-center gap-4 md:hidden"
        >
             <Link href="https://www.facebook.com/Cybermasterpk" target="_blank" className="text-white transition-opacity opacity-90 hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
             </Link>
             <Link href="https://wa.me/+923076399993" target="_blank" className="text-white transition-opacity opacity-90 hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.015-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.084 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
             </Link>
        </motion.div>

        {/* --- 3. DESKTOP MENU (Far right on desktop) --- */}
        <motion.div
          variants={contentVariants}
          animate={hidden ? "hidden" : "visible"}
          transition={contentTransition}
          className="flex-col items-end hidden space-y-10 text-sm uppercase md:flex"
        >
          {/* Info Bar */}
          <div className="flex items-center space-x-2 text-[#F7F7F7]">
            <div className="flex items-center gap-3">
              <Link href="https://www.facebook.com/Cybermasterpk" target="_blank" className="transition-opacity opacity-70 hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </Link>
              <Link href="https://wa.me/+923076399993" target="_blank" className="transition-opacity opacity-70 hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.015-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.084 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
              </Link>
            </div>
            <span className="px-2 text-white/80">|</span>
            <span>[PK]</span>
            <span className="min-w-[65px] text-right">{currentTime || "00:00 AM"}</span>
            <span className="px-2 text-white/80">|</span> 
            <button className="transition-opacity hover:opacity-100">EN</button>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col items-end space-y-2 group">
            {menuItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href} 
                className="transition-colors text-[#F7F7F7] group-hover:text-[#686868] hover:!text-[#F7F7F7]"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </motion.div>
      </nav>

      {/* --- MOBILE SIDEBAR DRAWER --- */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Sidebar Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 z-[60] w-72 bg-neutral-900 border-r border-white/10 flex flex-col p-6 md:hidden overflow-y-auto max-h-screen"
              style={{ overscrollBehavior: "contain", touchAction: "pan-y" }}
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-x-2">
                   <Image src="/cybermaster-logo.svg" alt="Logo" width={28} height={28} />
                   <span className="text-lg italic font-extrabold text-white">CYBERMASTER</span>
                </div>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-2 text-gray-400 transition-colors hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Sidebar Links */}
              <div className="flex flex-col space-y-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-4 px-4 py-3 text-base font-medium text-gray-300 transition-colors rounded-lg hover:bg-white/10 hover:text-white"
                  >
                    <span className="text-gray-400 group-hover:text-white">
                      {item.icon}
                    </span>
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Sidebar Footer */}
              <div className="w-full pt-8 mt-auto">
                <div className="flex flex-col items-center space-y-6">
                    
                    {/* Time / Location / Lang */}
                    <div className="flex items-center space-x-4 text-sm font-medium text-gray-400">
                        <span>[PK]</span>
                        <span className="text-gray-200">{currentTime || "00:00 AM"}</span>
                        <span className="text-gray-600">|</span>
                        <button className="text-gray-400 hover:text-white">EN</button>
                    </div>

                    {/* Social Icons inside drawer (also kept here for completeness) */}
                    <div className="flex gap-6">
                        <Link 
                        href="https://www.facebook.com/Cybermasterpk" 
                        target="_blank" 
                        className="text-gray-400 transition-colors hover:text-white"
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                        </Link>
                        <Link 
                        href="https://wa.me/+923076399993" 
                        target="_blank" 
                        className="text-gray-400 transition-colors hover:text-white"
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.015-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.084 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                        </svg>
                        </Link>
                    </div>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}