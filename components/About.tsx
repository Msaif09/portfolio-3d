"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    ArrowUpRight,
    Code2,
    Cpu,
    Database,
    Github,
    Layers,
    Linkedin,
    Smartphone,
    Sparkles,
    Wrench,
} from "lucide-react";
import { TechCategory, techStack } from "@/data/techStack";

gsap.registerPlugin(ScrollTrigger);

const categoryTabs: ("All" | TechCategory)[] = [
    "All",
    "Core & UI",
    "Architecture & DI",
    "Async & Data",
    "Platform & Tools",
];

const categoryIconMap: Record<TechCategory, typeof Code2> = {
    "Core & UI": Smartphone,
    "Architecture & DI": Layers,
    "Async & Data": Database,
    "Platform & Tools": Wrench,
};

const categoryAccentMap: Record<TechCategory, string> = {
    "Core & UI": "text-indigo-300 bg-indigo-500/15 border-indigo-400/25",
    "Architecture & DI": "text-cyan-300 bg-cyan-500/15 border-cyan-400/25",
    "Async & Data": "text-violet-300 bg-violet-500/15 border-violet-400/25",
    "Platform & Tools": "text-sky-300 bg-sky-500/15 border-sky-400/25",
};

export default function About() {
    const stackRef = useRef<HTMLElement>(null);
    const contactRef = useRef<HTMLElement>(null);
    const [selectedCategory, setSelectedCategory] = useState<"All" | TechCategory>("All");

    const visibleStack =
        selectedCategory === "All"
            ? techStack
            : techStack.filter((item) => item.category === selectedCategory);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".stack-header",
                { y: 24, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: stackRef.current,
                        start: "top 82%",
                        once: true,
                    },
                }
            );
        }, stackRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".stack-item-card",
                { y: 18, opacity: 0, scale: 0.96 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.45,
                    stagger: 0.03,
                    ease: "power2.out",
                    clearProps: "transform",
                }
            );
        }, stackRef);

        return () => ctx.revert();
    }, [selectedCategory]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".contact-reveal",
                { y: 28, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.75,
                    stagger: 0.1,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: contactRef.current,
                        start: "top 85%",
                        once: true,
                    },
                }
            );
        }, contactRef);

        return () => ctx.revert();
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    return (
        <>
            {/* 03 / Tech Stack Section */}
            <section
                id="stack"
                ref={stackRef}
                className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
            >
                <div className="mx-auto max-w-6xl">
                    <div className="stack-header mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <div>
                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 block mb-3">
                                03 / Engineering Toolkit
                            </span>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-50">
                                Tech Stack &amp;{" "}
                                <span className="text-gradient-accent">Architecture</span>
                            </h2>
                            <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-xl">
                                Modern Android libraries, reactive streams, and architectural foundations used in production.
                            </p>
                        </div>

                        {/* Category Filter */}
                        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#0C0F17]/90 p-1.5 backdrop-blur-md self-start">
                            {categoryTabs.map((tab) => {
                                const active = selectedCategory === tab;
                                return (
                                    <button
                                        key={tab}
                                        type="button"
                                        onClick={() => setSelectedCategory(tab)}
                                        className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer ${
                                            active
                                                ? "bg-indigo-500/20 text-indigo-100 border border-indigo-400/35"
                                                : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] border border-transparent"
                                        }`}
                                    >
                                        {tab}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {visibleStack.map((tech) => {
                            const Icon = categoryIconMap[tech.category];
                            const accent = categoryAccentMap[tech.category];

                            return (
                                <div
                                    key={tech.name}
                                    onMouseMove={handleMouseMove}
                                    className="stack-item-card bento-card group p-5 flex flex-col justify-between gap-4 hover:-translate-y-1"
                                >
                                    <div className="relative z-10 flex items-center justify-between gap-2">
                                        <div
                                            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${accent}`}
                                        >
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                                            {tech.category.split(" ")[0]}
                                        </span>
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-sm sm:text-base font-bold text-slate-100 group-hover:text-white transition-colors">
                                            {tech.name}
                                        </h3>
                                        <p className="text-[11px] text-slate-500 mt-0.5">{tech.category}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 04 / Connect Section */}
            <section
                id="contact"
                ref={contactRef}
                className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
            >
                <div className="mx-auto max-w-6xl">
                    <div
                        onMouseMove={handleMouseMove}
                        className="contact-reveal bento-card p-8 sm:p-12 md:p-14"
                    >
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-7">
                                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-200 mb-5">
                                    <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                                    <span>04 / Connect</span>
                                </div>

                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
                                    Let&apos;s Build Something{" "}
                                    <span className="text-gradient-brand">Exceptional.</span>
                                </h2>

                                <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
                                    Open to collaborating on ambitious Android products, Kotlin &amp; Jetpack Compose
                                    architecture, and mobile engineering opportunities.
                                </p>
                            </div>

                            <div className="lg:col-span-5 flex flex-col gap-4">
                                <a
                                    href="https://github.com/Msaif09"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-indigo-400/40 hover:bg-indigo-500/10 transition-all duration-300"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300 group-hover:scale-105 transition-transform">
                                            <Github className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                                                GitHub
                                            </p>
                                            <p className="text-base font-bold text-white">@Msaif09</p>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/mohammad-saif-1500412b4"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-cyan-400/40 hover:bg-cyan-500/10 transition-all duration-300"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 group-hover:scale-105 transition-transform">
                                            <Linkedin className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                                                LinkedIn
                                            </p>
                                            <p className="text-base font-bold text-white">Mohammad Saif</p>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                </a>
                            </div>
                        </div>

                        <div className="relative z-10 mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-500">
                            <span className="inline-flex items-center gap-2">
                                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                                Kotlin · Jetpack Compose · Clean Architecture
                            </span>
                            <span>1+ Year Production Experience · 15K+ Combined Downloads</span>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
