"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "./ProjectCard";
import { ProjectCategory, projects } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

type FilterOption = "all" | ProjectCategory;

const filters: { id: FilterOption; label: string; count: number }[] = [
    { id: "all", label: "All Work", count: projects.length },
    {
        id: "play-store",
        label: "Play Store Apps",
        count: projects.filter((p) => p.category === "play-store").length,
    },
    {
        id: "open-source",
        label: "Open Source",
        count: projects.filter((p) => p.category === "open-source").length,
    },
];

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

    const filteredProjects =
        activeFilter === "all"
            ? projects
            : projects.filter((project) => project.category === activeFilter);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".projects-header",
                { y: 28, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.75,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 82%",
                        once: true,
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".project-card-animate",
                { y: 24, opacity: 0, scale: 0.98 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.55,
                    stagger: 0.08,
                    ease: "power3.out",
                    clearProps: "transform",
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, [activeFilter]);

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-6xl">
                {/* Header & Filter Bar */}
                <div className="projects-header mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 block mb-3">
                            02 / Selected Work
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-50">
                            Featured <span className="text-gradient-accent">Projects</span>
                        </h2>
                        <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-xl">
                            Production Google Play Store releases and open-source Android engineering repositories.
                        </p>
                    </div>

                    {/* Interactive Filter Pills */}
                    <div
                        role="tablist"
                        aria-label="Filter projects"
                        className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#0C0F17]/90 p-1.5 backdrop-blur-md self-start"
                    >
                        {filters.map((filter) => {
                            const isActive = activeFilter === filter.id;
                            return (
                                <button
                                    key={filter.id}
                                    role="tab"
                                    aria-selected={isActive}
                                    type="button"
                                    onClick={() => setActiveFilter(filter.id)}
                                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                                        isActive
                                            ? "bg-gradient-to-r from-indigo-500/25 to-cyan-500/20 text-white border border-indigo-400/35 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                                            : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] border border-transparent"
                                    }`}
                                >
                                    <span>{filter.label}</span>
                                    <span
                                        className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                                            isActive
                                                ? "bg-indigo-400/20 text-indigo-200"
                                                : "bg-white/[0.05] text-slate-500"
                                        }`}
                                    >
                                        {filter.count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Balanced Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            spanWide={activeFilter === "all" && Boolean(project.featured)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
