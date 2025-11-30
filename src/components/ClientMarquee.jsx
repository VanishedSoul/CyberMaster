// src/components/ClientMarquee.jsx
"use client";

import Image from "next/image";

export default function ClientMarquee() {
  const logos = [
    "ah.png",
    "airtel.png",
    "ak.png",
    "azan.png",
    "call2phone.png",
    "cititel.png",
    "clicksat.png",
    "orange.png",
    "pace.png",
    "sbw.png",
    "sf.png",
    "skynet.png",
    "wolf.png",
    "worldnet.png",
  ];

  return (
    <section
      aria-labelledby="trusted-by-heading"
      className="pt-8 pb-10 bg-transparent"
    >
      <div className="container px-6 mx-auto">
        <h3
          id="trusted-by-heading"
          className="mb-6 font-serif text-sm font-light tracking-wider text-center text-gray-400 uppercase"
        >
          trusted by 100+ clients
        </h3>
      </div>

      <div
        className="relative max-w-4xl mx-auto overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          maskImage:
            "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 8%, rgba(0,0,0,1) 92%, rgba(0,0,0,0) 100%)",
        }}
      >
        {/* CHANGED: Added 'w-max' to force the track to be as wide as the content */}
        <div className="flex items-center gap-0 marquee-track will-change-transform w-max">
          
          {/* CHANGED: Added 'shrink-0' to prevent this group from squashing */}
          <div className="flex items-center shrink-0 marquee-run">
            {logos.map((name, i) => (
              <div key={`a-${name}-${i}`} className="flex items-center justify-center px-1">
                <div className="relative w-[120px] h-[40px] md:w-[160px] md:h-[56px] opacity-90">
                  <Image
                    src={`/clientlogos/${name}`}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 120px, 160px"
                    style={{ objectFit: "contain" }}
                    priority={false}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* CHANGED: Added 'shrink-0' here too */}
          <div className="flex items-center shrink-0 marquee-run">
            {logos.map((name, i) => (
              <div key={`b-${name}-${i}`} className="flex items-center justify-center px-1">
                <div className="relative w-[120px] h-[40px] md:w-[160px] md:h-[56px] opacity-90">
                  <Image
                    src={`/clientlogos/${name}`}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 120px, 160px"
                    style={{ objectFit: "contain" }}
                    priority={false}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}