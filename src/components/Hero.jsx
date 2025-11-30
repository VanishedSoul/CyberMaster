"use client";

import { motion } from "framer-motion";
import LightCanvas from "./LightCanvas";
import Image from "next/image";
import Link from "next/link"; 
import ClientMarquee from "./ClientMarquee.jsx";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[100dvh] overflow-hidden hero-streak-container pb-safe">
      {/* Light animation */}
      <LightCanvas speed={0.05} intensity={0.25} followStrength={0.18} />

      {/* Dark base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-900 via-black to-neutral-950 -z-30" />

      {/* MAIN WRAPPER */}
            {/* MAIN WRAPPER 
          CHANGES:
          1. Changed 'md:mr-8' to 'md:mx-auto' -> Centers the whole container on Tablet.
          2. Moved 'lg:mr-24' and 'lg:ml-auto' -> Restores right-alignment only on Desktop.
          3. Changed 'md:pt-0' to 'lg:pt-0' -> Keeps top padding on Tablet.
      */}
      <div className="relative flex flex-col justify-center flex-grow w-full max-w-6xl px-4 pt-20 ml-auto md:px-12 md:mx-auto lg:ml-auto lg:pt-0">
        
        {/* Content Container */}
                {/* Content Container 
            CHANGES:
            1. Changed 'md:flex-row' to 'lg:flex-row' -> Keeps Tablet vertical (stacked).
            2. Changed 'md:justify-end' to 'lg:justify-end' -> Centers Tablet content vertically.
        */}
        <div className="flex flex-col-reverse items-center justify-center gap-4 md:flex-row lg:gap-2 md:justify-end">
          
          {/* LEFT TEXT 
             - Added 'flex flex-col' to enable vertical flex layout.
             - Added 'min-h-[55dvh]' so the text block forces itself to be tall on mobile.
             - Added 'justify-evenly' to distribute the empty space equally between elements.
             - Added 'md:justify-center md:min-h-0 md:gap-6' to reset this behavior on Desktop.
          */}
          <div className="flex-1 flex flex-col min-h-[55dvh] justify-center gap-6 md:justify-center md:min-h-0 md:gap-6 text-center max-w-lg md:max-w-none">
            
            <motion.h2
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="hidden mb-2 font-serif text-xl italic text-gray-200 md:block md:text-2xl"
            >
              I'M
            </motion.h2>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.5 }}
              className="font-serif text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl lg:whitespace-nowrap"
            >
              MUHAMMAD SHAKEEL
              {/* Kept mt-2 here because this sub-text belongs tightly to the name */}
              <span className="block mt-2 font-serif text-sm font-normal text-gray-300 whitespace-normal md:text-xl md:mt-3">
                Certified MikroTik Instructor & Experienced Network Engineer
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.5 }}
              // REMOVED 'mt-4' -> Spacing is now handled by justify-evenly parent
              className="max-w-md mx-auto font-serif text-sm leading-relaxed text-gray-400 md:text-lg"
            >
              Specialized in Enterprise-Grade Routing, Switching, IPv6, Wireless
              Technologies & Secure Network Design
            </motion.p>

            {/* --- BUTTONS SECTION --- */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              // REMOVED 'mt-12' -> Spacing is now handled by justify-evenly parent
              className="flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-12"
            >
              {/* Button 1: Profile */}
              <Link
                href="#expertise"
                className="w-auto px-6 py-2.5 text-m font-bold tracking-widest text-center text-black transition-transform bg-white rounded-full hover:scale-105 active:scale-95 md:px-8 md:py-3 md:text-sm"
              >
                VIEW PROFILE
              </Link>

              {/* Button 2: WhatsApp */}
              <Link
                href="https://wa.me/+923076399993"
                target="_blank"
                rel="noopener noreferrer"
                className="w-auto flex items-center justify-center gap-2 px-6 py-2.5 text-m font-bold tracking-widest text-white transition-all border rounded-full border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 hover:scale-105 active:scale-95 md:px-8 md:py-3 md:text-sm"
              >
                <span>WHATSAPP</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-3.5 h-3.5 md:w-4 md:h-4 text-green-400"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT PORTRAIT (Hidden on Mobile) */}
          <div className="items-center justify-center hidden md:flex md:justify-start">
            <div className="relative md:max-w-[180px] lg:max-w-[190px]">
              <Image
                src="/portrait.png"
                alt="Muhammad Shakeel"
                width={400}
                height={700}
                className="object-contain w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="w-full mt-auto">
        <ClientMarquee />
      </div>
    </section>
  );
}