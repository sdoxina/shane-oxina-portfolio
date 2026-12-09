"use client";

import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function Navigation({
  sections,
  resume,
}: {
  sections: { id: string; label: string }[];
  resume: string;
}) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const mobileViewport = matchMedia("(max-width: 920px)");
    function closeOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !menuButton.current?.contains(event.target) &&
        !navigation.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        menuButton.current?.focus();
      }
    }

    function closeOnFocusOutside(event: FocusEvent) {
      if (
        event.target instanceof Element &&
        event.target.matches(":focus-visible")
      ) {
        closeOutside(event);
      }
    }

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (!event.matches) setOpen(false);
    }

    document.addEventListener("click", closeOutside);
    document.addEventListener("focusin", closeOnFocusOutside);
    document.addEventListener("keydown", closeOnEscape);
    mobileViewport.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("click", closeOutside);
      document.removeEventListener("focusin", closeOnFocusOutside);
      document.removeEventListener("keydown", closeOnEscape);
      mobileViewport.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  function toggleTheme() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ??
      (matchMedia("(prefers-color-scheme: dark)").matches ? "twilight" : "day");
    const next = current === "day" ? "twilight" : "day";
    root.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
  }

  return (
    <div className="nav-controls">
      <button
        type="button"
        className="menu-toggle button"
        ref={menuButton}
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <svg
          viewBox="0 0 20 20"
          className="menu-icon"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d={open ? "m5 5 10 10M15 5 5 15" : "M3 5h14M3 10h14M3 15h14"} />
        </svg>
        {open ? "Close" : "Menu"}
      </button>
      <nav
        className="primary-nav"
        ref={navigation}
        id="primary-nav"
        aria-label="Primary"
        data-open={open}
      >
        {sections.map(({ id, label }) => (
          <a key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          className="button resume-nav"
          href={resume}
          download
          onClick={() => {
            if (open) {
              setOpen(false);
              menuButton.current?.focus();
            }
          }}
        >
          <span className="resume-desktop">Résumé</span>
          <span className="resume-mobile">Download résumé</span>
        </a>
      </nav>
      <button
        type="button"
        className="theme-toggle"
        aria-label="Switch between day and twilight themes"
        onClick={toggleTheme}
      >
        <span className="moon-icon" aria-hidden="true">
          ☾
        </span>
        <span className="sun-icon" aria-hidden="true">
          ☀
        </span>
      </button>
    </div>
  );
}

export function HeroArt() {
  const [count, setCount] = useState(0);
  const reduce = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <div className="hero-art">
        <Image
          className="hero-gingham-frame"
          src="/assets/img/gingham-blue.webp"
          alt=""
          width={800}
          height={800}
          preload
        />
        <motion.button
          type="button"
          className="mascot"
          aria-label="Say hello to the cat loaf"
          whileTap={reduce ? undefined : { scale: 0.94 }}
          onClick={() => setCount(count + 1)}
        >
          <Image
            src="/assets/img/violet-blue-cat-loaf.webp"
            alt=""
            width={256}
            height={256}
          />
        </motion.button>
        {count > 0 && count % 5 === 0 && (
          <motion.span
            key={count}
            className="mascot-reaction"
            role="status"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ✦ Hello, friend! ✧
          </motion.span>
        )}
      </div>
    </MotionConfig>
  );
}
