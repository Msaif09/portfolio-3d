"use client";

import {
    ArrowUpRight,
    BookOpen,
    Github,
    GraduationCap,
    Landmark,
    MoonStar,
    ShieldCheck,
    Smartphone,
    Sparkles,
} from "lucide-react";
import { Project, ProjectIconKey } from "@/data/projects";

interface ProjectCardProps {
    project: Project;
    spanWide?: boolean;
}

const iconMap: Record<ProjectIconKey, typeof BookOpen> = {
    book: BookOpen,
    graduation: GraduationCap,
    moon: MoonStar,
    landmark: Landmark,
    shield: ShieldCheck,
};

const iconColorMap: Record<ProjectIconKey, string> = {
    book: "from-indigo-500/25 to-cyan-500/15 border-indigo-400/30 text-indigo-300",
    graduation: "from-cyan-500/25 to-sky-500/15 border-cyan-400/30 text-cyan-300",
    moon: "from-violet-500/25 to-indigo-500/15 border-violet-400/30 text-violet-300",
    landmark: "from-sky-500/25 to-indigo-500/15 border-sky-400/30 text-sky-300",
    shield: "from-amber-500/25 to-orange-500/10 border-amber-400/30 text-amber-300",
};

export default function ProjectCard({ project, spanWide = false }: ProjectCardProps) {
    const Icon = iconMap[project.iconKey];
    const iconStyles = iconColorMap[project.iconKey];

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    return (
        <article
            onMouseMove={handleMouseMove}
            className={`project-card-animate bento-card group p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-1.5 ${
                spanWide ? "lg:col-span-2" : "lg:col-span-1"
            }`}
        >
            <div className="relative z-10">
                {/* Top Row: Icon + Status Badge */}
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div
                        className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br border transition-transform duration-300 group-hover:scale-105 ${iconStyles}`}
                    >
                        <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                        {project.featured && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-[11px] font-semibold text-indigo-200">
                                <Sparkles className="w-3 h-3 text-cyan-300" />
                                Featured
                            </span>
                        )}
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${
                                project.category === "play-store"
                                    ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                                    : "border-slate-400/20 bg-white/[0.04] text-slate-300"
                            }`}
                        >
                            {project.category === "play-store" ? (
                                <>
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                    Live on Play Store
                                </>
                            ) : (
                                <>
                                    <Github className="w-3 h-3" />
                                    Open Source
                                </>
                            )}
                        </span>
                    </div>
                </div>

                {/* Title & Role */}
                <div className="mb-3">
                    <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-indigo-200 transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-cyan-300/90 mt-1">{project.role}</p>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6">
                    {project.description}
                </p>
            </div>

            {/* Footer: Tech Pills + Action Button */}
            <div className="relative z-10 mt-auto pt-4 border-t border-white/[0.07] flex flex-col gap-5">
                <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300 transition-colors group-hover:border-indigo-400/25 group-hover:text-slate-100"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3">
                    {project.playStoreUrl && (
                        <a
                            href={project.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(99,102,241,0.5)] hover:shadow-[0_12px_28px_-4px_rgba(34,211,238,0.45)] transition-all duration-300 group/btn"
                        >
                            <Smartphone className="w-4 h-4" />
                            <span>View on Play Store</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </a>
                    )}
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-100 hover:bg-indigo-500/15 hover:border-indigo-400/40 transition-all duration-300 group/btn"
                        >
                            <Github className="w-4 h-4" />
                            <span>View on GitHub</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
