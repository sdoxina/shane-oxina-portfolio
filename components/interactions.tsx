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
    <div
      className="nav-controls"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <button
        type="button"
        className="menu-toggle button"
        ref={menuButton}
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        className="primary-nav"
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
          onClick={() => setOpen(false)}
        >
          Résumé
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

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);

  return (
    <>
      <button
        type="button"
        className="button"
        onClick={async () => {
          clearTimeout(timeout.current);
          try {
            await navigator.clipboard.writeText(email);
            setMessage("Email copied ✦");
          } catch {
            setMessage(
              "Couldn’t copy. You can select the email address above.",
            );
          }
          timeout.current = setTimeout(() => setMessage(""), 3500);
        }}
      >
        Copy email
      </button>
      <p className="copy-feedback" role="status">
        {message}
      </p>
    </>
  );
}

export function HeroArt() {
  const [count, setCount] = useState(0);
  const reduce = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <div className="hero-art">
        <Image
          className="hero-illustration"
          src="/art/hero-illustration.svg"
          alt=""
          width={540}
          height={430}
          preload
        />
        <motion.button
          type="button"
          className="mascot"
          aria-label="Say hello to the bunny mascot"
          whileTap={reduce ? undefined : { scale: 0.94 }}
          onClick={() => setCount(count + 1)}
        >
          <Image src="/art/mascot.svg" alt="" width={212} height={217} />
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
