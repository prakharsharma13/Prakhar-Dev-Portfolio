"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useTheme } from "next-themes";
import {
  Home,
  User,
  Layers,
  Briefcase,
  FolderGit2,
  Mail,
  Sun,
  Moon,
  Copy,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { EASE_OUT } from "@/animations/variants";
import { SITE, SOCIALS } from "@/constants/site";

const NAV = [
  { id: "hero", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "What I build", icon: Layers },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "github", label: "GitHub", icon: SiGithub },
  { id: "contact", label: "Contact", icon: Mail },
];

/** ⌘K / Ctrl+K command palette, Linear-style. Also opens via a custom event. */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const lenis = useLenis();

  useEffect(() => setMounted(true), []);

  // Lenis hijacks the wheel globally, so lock the page + pause Lenis while
  // the palette is open (the list scrolls natively via data-lenis-prevent).
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    // let the dialog close before scrolling/navigating
    setTimeout(fn, 120);
  };

  const goTo = (id: string) =>
    run(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));

  const openUrl = (url: string) => run(() => window.open(url, "_blank"));

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[120] flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg"
          >
            <Command
              className="surface overflow-hidden rounded-2xl"
              loop
            >
              <div className="flex items-center gap-2 border-b border-border px-4">
                <span className="text-muted-foreground">⌘</span>
                <Command.Input
                  autoFocus
                  placeholder="Type a command or search…"
                  className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>

              <Command.List
                data-lenis-prevent
                className="max-h-[60vh] overflow-y-auto overscroll-contain p-2"
              >
                <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">
                  No results.
                </Command.Empty>

                <Group heading="Navigation">
                  {NAV.map((n) => (
                    <Item key={n.id} onSelect={() => goTo(n.id)}>
                      <n.icon className="size-4 text-muted-foreground" />
                      {n.label}
                    </Item>
                  ))}
                </Group>

                <Group heading="Links">
                  <Item onSelect={() => openUrl(SOCIALS.github)}>
                    <SiGithub className="size-4 text-muted-foreground" /> GitHub
                    <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/50" />
                  </Item>
                  <Item onSelect={() => openUrl(SOCIALS.linkedin)}>
                    <FaLinkedinIn className="size-4 text-muted-foreground" /> LinkedIn
                    <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/50" />
                  </Item>
                  <Item onSelect={() => openUrl(SOCIALS.leetcode)}>
                    <SiLeetcode className="size-4 text-muted-foreground" /> LeetCode
                    <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/50" />
                  </Item>
                  <Item onSelect={() => openUrl(SITE.resumeUrl)}>
                    <FileText className="size-4 text-muted-foreground" /> Résumé
                    <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/50" />
                  </Item>
                </Group>

                <Group heading="Actions">
                  <Item
                    onSelect={() =>
                      run(() => navigator.clipboard?.writeText(SITE.email))
                    }
                  >
                    <Copy className="size-4 text-muted-foreground" /> Copy email
                  </Item>
                  <Item
                    onSelect={() =>
                      run(() =>
                        setTheme(resolvedTheme === "dark" ? "light" : "dark")
                      )
                    }
                  >
                    {resolvedTheme === "dark" ? (
                      <Sun className="size-4 text-muted-foreground" />
                    ) : (
                      <Moon className="size-4 text-muted-foreground" />
                    )}
                    Toggle theme
                  </Item>
                </Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function Group({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <Command.Group
      heading={heading}
      className="mb-1 px-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-muted-foreground/60"
    >
      {children}
    </Command.Group>
  );
}

function Item({
  children,
  onSelect,
}: {
  children: React.ReactNode;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-foreground/90 transition-colors data-[selected=true]:bg-foreground/[0.06] data-[selected=true]:text-foreground dark:data-[selected=true]:bg-white/[0.06]"
    >
      {children}
    </Command.Item>
  );
}
