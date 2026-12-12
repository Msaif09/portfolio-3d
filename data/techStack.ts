export type TechCategory = "Core & UI" | "Architecture & DI" | "Async & Data" | "Platform & Tools";

export interface TechItem {
    name: string;
    category: TechCategory;
}

// Tech stack data for Stack section
export const techStack: TechItem[] = [
    { name: "Kotlin", category: "Core & UI" },
    { name: "Jetpack Compose", category: "Core & UI" },
    { name: "XML Layouts", category: "Core & UI" },
    { name: "Material Design", category: "Core & UI" },
    { name: "Clean Architecture", category: "Architecture & DI" },
    { name: "MVVM", category: "Architecture & DI" },
    { name: "Hilt", category: "Architecture & DI" },
    { name: "Coroutines", category: "Async & Data" },
    { name: "Flow", category: "Async & Data" },
    { name: "Retrofit", category: "Async & Data" },
    { name: "Room", category: "Async & Data" },
    { name: "REST API", category: "Async & Data" },
    { name: "SQLite", category: "Async & Data" },
    { name: "Android SDK", category: "Platform & Tools" },
    { name: "Firebase", category: "Platform & Tools" },
    { name: "Git", category: "Platform & Tools" },
];
