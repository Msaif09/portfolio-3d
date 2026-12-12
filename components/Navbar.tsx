"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeSection, setActiveSection] = useState("");
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 24);

            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

            const sectionIds = ["about", "projects", "stack", "contact"];
            let current = "";
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= window.innerHeight * 0.4) {
                        current = `#${id}`;
                    }
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Top Scroll Progress Line */}
            <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none">
                <div
                    className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-violet-500 transition-[width] duration-75"
                    style={{ width: `${scrollProgress}%` }}
                />
            </div>

            <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
                <nav
                    aria-label="Primary Navigation"
                    className={`mx-auto max-w-5xl rounded-2xl transition-all duration-300 pointer-events-auto ${
                        scrolled
                            ? "bg-[#0B0E17]/85 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8)] px-4 sm:px-6 py-3"
                            : "bg-[#0B0E17]/40 backdrop-blur-md border border-white/[0.06] px-4 sm:px-6 py-3.5"
                    }`}
                >
                    <div className="flex items-center justify-between gap-4">
                        {/* Brand */}
                        <a
                            href="#"
                            className="flex items-center gap-3 group focus:outline-none"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-xs font-black tracking-tight text-slate-950 shadow-[0_0_20px_rgba(99,102,241,0.45)] transition-transform duration-300 group-hover:scale-105">
                                MS
                            </span>
                            <span className="text-sm font-semibold tracking-tight text-slate-100 group-hover:text-white">
                                Mohammad Saif
                            </span>
                        </a>

                        {/* Desktop Nav Links */}
                        <div className="hidden md:flex items-center gap-1 rounded-xl bg-white/[0.03] p-1 border border-white/[0.05]">
                            {navLinks.map((link) => {
                                const isActive = activeSection === link.href;
                                return (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                                            isActive
                                                ? "bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 shadow-[0_0_16px_rgba(99,102,241,0.2)]"
                                                : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] border border-transparent"
                                        }`}
                                    >
                                        {link.label}
                                    </a>
                                );
                            })}
                        </div>

                        {/* External Actions + Mobile Toggle */}
                        <div className="flex items-center gap-2">
                            <a
                                href="https://github.com/Msaif09"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub Profile"
                                className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white hover:border-indigo-400/40 hover:bg-indigo-500/10 transition-all"
                            >
                                <Github className="w-4 h-4" />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/mohammad-saif-1500412b4"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn Profile"
                                className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white hover:border-cyan-400/40 hover:bg-cyan-500/10 transition-all"
                            >
                                <Linkedin className="w-4 h-4" />
                            </a>

                            <button
                                type="button"
                                onClick={() => setMobileOpen((prev) => !prev)}
                                aria-label="Toggle Menu"
                                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10 transition-colors"
                            >
                                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    {mobileOpen && (
                        <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1.5">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <div className="flex items-center gap-2 pt-2">
                                <a
                                    href="https://github.com/Msaif09"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 inline-flex items-center justify-center gap-2 py-2 rounded-xl border border-white/10 bg-white/[0.04] text-xs font-medium text-slate-200"
                                >
                                    <Github className="w-3.5 h-3.5" />
                                    GitHub
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/mohammad-saif-1500412b4"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 inline-flex items-center justify-center gap-2 py-2 rounded-xl border border-white/10 bg-white/[0.04] text-xs font-medium text-slate-200"
                                >
                                    <Linkedin className="w-3.5 h-3.5" />
                                    LinkedIn
                                </a>
                            </div>
                        </div>
                    )}
                </nav>
            </header>
        </>
    );
}
