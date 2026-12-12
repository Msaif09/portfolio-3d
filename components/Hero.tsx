"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDownRight, ArrowUpRight, Github, Layers, Smartphone, Sparkles, Terminal } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    const codeCardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".hero-stagger",
                { y: 28, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.85,
                    stagger: 0.09,
                    ease: "power3.out",
                    clearProps: "transform",
                }
            );

            gsap.fromTo(
                ".hero-visual",
                { y: 32, opacity: 0, scale: 0.96 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    delay: 0.2,
                    ease: "power3.out",
                    clearProps: "transform",
                }
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = codeCardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        const rotateX = ((rect.height / 2 - y) / rect.height) * 8;
        const rotateY = ((x - rect.width / 2) / rect.width) * 8;
        gsap.to(card, {
            rotateX,
            rotateY,
            duration: 0.35,
            ease: "power2.out",
            transformPerspective: 1000,
        });
    };

    const handleCardMouseLeave = () => {
        const card = codeCardRef.current;
        if (!card) return;
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.55,
            ease: "power3.out",
        });
    };

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
            {/* Ambient Gradient Glows */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="animate-aurora absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-indigo-600/20 blur-[130px]" />
                <div className="animate-aurora-delayed absolute top-1/3 -right-24 h-[380px] w-[380px] rounded-full bg-cyan-500/15 blur-[130px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-6xl w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                    {/* Left Editorial Column */}
                    <div className="lg:col-span-7 flex flex-col items-start text-left">
                        {/* Status Pill */}
                        <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-indigo-200 mb-6 backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                            </span>
                            <span>Android Engineer · SGEmplus Global</span>
                        </div>

                        {/* Display Title */}
                        <h1 className="hero-stagger text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.06] text-slate-50 mb-6">
                            <span className="block text-slate-400 text-xl sm:text-2xl font-semibold tracking-normal mb-2">
                                Mohammad Saif
                            </span>
                            <span className="text-gradient-brand">
                                Crafting Resilient Android Experiences.
                            </span>
                        </h1>

                        {/* Lead Copy */}
                        <p className="hero-stagger text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mb-8">
                            Specializing in <span className="text-slate-200 font-medium">Kotlin</span>,{" "}
                            <span className="text-slate-200 font-medium">Jetpack Compose</span>, and{" "}
                            <span className="text-slate-200 font-medium">Clean Architecture</span>.
                            Building scalable, production-grade Android apps shipped to thousands of users on Google Play.
                        </p>

                        {/* Action Buttons */}
                        <div className="hero-stagger flex flex-wrap items-center gap-4 mb-10">
                            <MagneticButton
                                href="#projects"
                                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-6px_rgba(99,102,241,0.55)] hover:shadow-[0_14px_38px_-4px_rgba(34,211,238,0.45)] transition-all duration-300"
                            >
                                <span>Explore Featured Work</span>
                                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                            </MagneticButton>

                            <a
                                href="https://github.com/Msaif09"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-200 hover:bg-white/[0.08] hover:border-indigo-400/40 transition-all duration-300 backdrop-blur-md"
                            >
                                <Github className="w-4 h-4 text-slate-300 group-hover:text-white" />
                                <span>GitHub</span>
                                <ArrowUpRight className="w-4 h-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>

                            <a
                                href="#contact"
                                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-slate-400 hover:text-cyan-300 transition-colors"
                            >
                                <span>Get in Touch</span>
                            </a>
                        </div>

                        {/* Compact Key Metrics Strip */}
                        <div className="hero-stagger grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/[0.08] w-full max-w-xl">
                            <div>
                                <div className="text-2xl sm:text-3xl font-extrabold text-gradient-accent">1+</div>
                                <div className="text-xs sm:text-sm text-slate-400 mt-0.5">Year Production Experience</div>
                            </div>
                            <div>
                                <div className="text-2xl sm:text-3xl font-extrabold text-gradient-accent">3</div>
                                <div className="text-xs sm:text-sm text-slate-400 mt-0.5">Live Play Store Apps</div>
                            </div>
                            <div>
                                <div className="text-2xl sm:text-3xl font-extrabold text-gradient-accent">15K+</div>
                                <div className="text-xs sm:text-sm text-slate-400 mt-0.5">Combined Downloads</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Engineering Showcase Card */}
                    <div className="lg:col-span-5 hero-visual">
                        <div
                            ref={codeCardRef}
                            onMouseMove={handleCardMouseMove}
                            onMouseLeave={handleCardMouseLeave}
                            className="bento-card p-6 sm:p-7"
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            {/* Window Chrome */}
                            <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
                                <div className="flex items-center gap-2">
                                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                                    <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                                        <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                                        AppViewModel.kt
                                    </span>
                                </div>
                                <span className="rounded-full bg-cyan-500/10 border border-cyan-400/25 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                                    Compose + Hilt
                                </span>
                            </div>

                            {/* Clean Kotlin Code Snippet */}
                            <pre className="relative z-10 font-mono text-xs sm:text-[13px] leading-6 text-slate-300 overflow-x-auto">
                                <code>
                                    <span className="text-violet-400">@HiltViewModel</span>
                                    {"\n"}
                                    <span className="text-indigo-400">class</span>{" "}
                                    <span className="text-cyan-300">PortfolioViewModel</span>{" "}
                                    <span className="text-violet-400">@Inject constructor</span>(
                                    {"\n"}
                                    {"  "}
                                    <span className="text-indigo-400">private val</span> getApps:{" "}
                                    <span className="text-cyan-300">GetProductionAppsUseCase</span>
                                    {"\n"}
                                    ) : <span className="text-cyan-300">ViewModel</span>() {"{"}
                                    {"\n"}
                                    {"  "}
                                    <span className="text-indigo-400">val</span> uiState:{" "}
                                    <span className="text-cyan-300">StateFlow</span>&lt;UiState&gt; = getApps()
                                    {"\n"}
                                    {"    "}.<span className="text-amber-300">flowOn</span>(Dispatchers.IO)
                                    {"\n"}
                                    {"    "}.<span className="text-amber-300">stateIn</span>(viewModelScope, Lazily, Loading)
                                    {"\n"}
                                    {"}"}
                                </code>
                            </pre>

                            {/* Architectural Highlights */}
                            <div className="relative z-10 mt-6 pt-5 border-t border-white/[0.08] grid grid-cols-2 gap-3">
                                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-200 mb-1">
                                        <Layers className="w-3.5 h-3.5 text-indigo-400" />
                                        <span>Clean Architecture</span>
                                    </div>
                                    <p className="text-[11px] text-slate-400">
                                        Modular data, domain &amp; Compose UI layers
                                    </p>
                                </div>
                                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-200 mb-1">
                                        <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                                        <span>Offline-First</span>
                                    </div>
                                    <p className="text-[11px] text-slate-400">
                                        Room persistence + Retrofit sync
                                    </p>
                                </div>
                            </div>

                            {/* Bottom Badge Strip */}
                            <div className="relative z-10 mt-4 flex items-center justify-between text-[11px] font-mono text-slate-400">
                                <span className="inline-flex items-center gap-1.5 text-indigo-300">
                                    <Sparkles className="w-3 h-3" />
                                    Material Design 3
                                </span>
                                <span>Coroutines · Flow · Hilt</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
