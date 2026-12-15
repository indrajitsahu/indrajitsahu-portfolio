"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, Folder, House, Mail, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, type SectionId } from "@/data/portfolio";
import { scrollToTop } from "@/lib/scroll-to-top";

const icons: Record<SectionId, typeof House> = {
  home: House,
  projects: Folder,
  experience: Briefcase,
  skills: Wrench,
  credentials: Award,
  contact: Mail,
};

export function NavDock() {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    // A thin band across the middle of the viewport decides the active section.
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(hit.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed top-4 left-1/2 z-40 -translate-x-1/2 rounded-2xl border border-line bg-raised/85 p-1 shadow-lg shadow-black/40 backdrop-blur-xl"
    >
      <ul className="flex sm:gap-1">
        {navItems.map(({ id, label }) => {
          const Icon = icons[id];
          const isActive = active === id;
          return (
            <li key={id}>
              <motion.a
                // The identity card sits above #home on mobile, so Home goes to the very top instead.
                href={id === "home" ? "#top" : `#${id}`}
                onClick={
                  id === "home"
                    ? (event) => {
                        event.preventDefault();
                        scrollToTop();
                      }
                    : undefined
                }
                aria-label={label}
                aria-current={isActive ? "true" : undefined}
                whileTap={{ scale: 0.94, y: 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                className={`group relative grid size-11 place-items-center rounded-xl transition-colors ${
                  isActive ? "text-white" : "text-white/80 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-xl bg-orange tactile"
                    transition={{ type: "spring", stiffness: 450, damping: 34 }}
                  />
                )}
                <Icon aria-hidden className="relative size-[18px]" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-full mt-3 hidden -translate-y-1 scale-95 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-ink opacity-0 transition duration-200 ease-out-expo group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 sm:block"
                >
                  {label}
                </span>
              </motion.a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
