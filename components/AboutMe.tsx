"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Clock, Cpu, Download, Layers, Smartphone, ArrowUpRight } from "lucide-react";
import profileImg from "@/data/images/profile.png";

gsap.registerPlugin(ScrollTrigger);

const metrics = [
    {
        value: 1,
        suffix: "+",
        label: "Year Production Experience",
        detail: "Full-time Android engineering delivering live features",
        icon: Clock,
        accent: "from-indigo-500/20 to-indigo-500/5 border-indigo-400/25 text-indigo-300",
    },
    {
        value: 3,
        suffix: "",
        label: "Live Play Store Apps",
        detail: "Shipped, maintained & scaled in production",
        icon: Smartphone,
        accent: "from-cyan-500/20 to-cyan-500/5 border-cyan-400/25 text-cyan-300",
    },
    {
        value: 15,
        suffix: "K+",
        label: "Combined Downloads",
        detail: "Across published educational & utility Android apps",
        icon: Download,
        accent: "from-violet-500/20 to-violet-500/5 border-violet-400/25 text-violet-300",
    },
];

const pillars = [
    {
        title: "Clean Architecture & MVVM",
        description: "Testable, decoupled layers with unidirectional data flow and Hilt dependency injection.",
        icon: Layers,
    },
    {
        title: "Reactive Concurrency",
        description: "Structured async pipelines using Kotlin Coroutines, StateFlow, Retrofit, and Room.",
        icon: Cpu,
    },
];

export default function AboutMe() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".about-bento-item",
                { y: 36, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.75,
                    stagger: 0.1,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        once: true,
                    },
                }
            );

            const counters = document.querySelectorAll<HTMLElement>(".metric-counter");
            counters.forEach((el) => {
                const target = Number(el.dataset.target || "0");
                const suffix = el.dataset.suffix || "";
                const obj = { val: 0 };

                gsap.to(obj, {
                    val: target,
                    duration: 1.4,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 88%",
                        once: true,
                    },
                    onUpdate: () => {
                        el.textContent = `${Math.round(obj.val)}${suffix}`;
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    return (
        <section
            id="about"
            ref={sectionRef}
            className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="about-bento-item mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400 block mb-3">
                            01 / About
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-50">
                            Engineering with{" "}
                            <span className="text-gradient-accent">Craft &amp; Precision</span>
                        </h2>
                    </div>
                    <p className="text-sm sm:text-base text-slate-400 max-w-md">
                        Focused on clean architecture, smooth 60fps interfaces, and reliable mobile experiences.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Profile Card */}
                    <div
                        onMouseMove={handleMouseMove}
                        className="about-bento-item bento-card lg:col-span-8 p-6 sm:p-8 flex flex-col md:flex-row items-center md:items-start gap-7"
                    >
                        {/* Profile Image */}
                        <div className="relative shrink-0">
                            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-indigo-500 via-cyan-400 to-violet-500 opacity-50 blur-md" />
                            <div className="relative h-36 w-36 sm:h-44 sm:w-44 rounded-2xl overflow-hidden border border-white/15 bg-slate-900">
                                <Image
                                    src={profileImg}
                                    alt="Mohammad Saif"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Bio */}
                        <div className="relative z-10 flex-1 text-center md:text-left">
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300 mb-3">
                                <span>Hello, I&apos;m Mohammad Saif</span>
                            </div>

                            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-4">
                                Passionate Android developer with{" "}
                                <strong className="text-white font-semibold">1+ year</strong> of production experience
                                crafting high-quality mobile applications. Currently working full-time at{" "}
                                <a
                                    href="https://sgemplusglobal.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-cyan-300 font-semibold hover:text-cyan-200 underline decoration-cyan-400/40 underline-offset-4 transition-colors"
                                >
                                    SGEmplus Global
                                </a>
                                .
                            </p>

                            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                                Shipped <strong className="text-slate-200 font-semibold">3 live Play Store apps</strong> with{" "}
                                <strong className="text-slate-200 font-semibold">15K+ combined downloads</strong>, specializing
                                in Kotlin, Jetpack Compose, Clean Architecture, Hilt, Retrofit, Room, Coroutines, and Flow.
                            </p>
                        </div>
                    </div>

                    {/* Current Role Card */}
                    <div
                        onMouseMove={handleMouseMove}
                        className="about-bento-item bento-card lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between"
                    >
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 border border-indigo-400/25">
                                    <Briefcase className="w-5 h-5 text-indigo-300" />
                                </div>
                                <span className="rounded-full bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                                    Current Role
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-1">Full-Time Android Developer</h3>
                            <a
                                href="https://sgemplusglobal.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors mb-3"
                            >
                                <span>SGEmplus Global</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Building scalable production Android apps with modern architecture patterns, reactive state management, and clean code.
                            </p>
                        </div>
                    </div>

                    {/* 3 Metric Cards */}
                    {metrics.map((metric) => {
                        const Icon = metric.icon;
                        return (
                            <div
                                key={metric.label}
                                onMouseMove={handleMouseMove}
                                className="about-bento-item bento-card lg:col-span-4 p-6"
                            >
                                <div className="relative z-10 flex items-start justify-between gap-4 mb-4">
                                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br border ${metric.accent}`}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                                        Verified Impact
                                    </span>
                                </div>
                                <div
                                    className="metric-counter relative z-10 text-4xl sm:text-5xl font-black tracking-tight text-gradient-brand mb-1.5"
                                    data-target={metric.value}
                                    data-suffix={metric.suffix}
                                >
                                    {metric.value}
                                    {metric.suffix}
                                </div>
                                <div className="relative z-10 text-sm font-semibold text-slate-100 mb-1">
                                    {metric.label}
                                </div>
                                <p className="relative z-10 text-xs text-slate-400">{metric.detail}</p>
                            </div>
                        );
                    })}

                    {/* 2 Engineering Pillars */}
                    {pillars.map((pillar) => {
                        const Icon = pillar.icon;
                        return (
                            <div
                                key={pillar.title}
                                onMouseMove={handleMouseMove}
                                className="about-bento-item bento-card lg:col-span-6 p-6 flex items-start gap-4"
                            >
                                <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-indigo-300">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="relative z-10">
                                    <h4 className="text-base font-bold text-slate-100 mb-1">{pillar.title}</h4>
                                    <p className="text-sm text-slate-400 leading-relaxed">{pillar.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
