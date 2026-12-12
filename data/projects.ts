export type ProjectCategory = "play-store" | "open-source";
export type ProjectIconKey = "book" | "graduation" | "moon" | "landmark" | "shield";

export interface Project {
    id: string;
    title: string;
    role: string;
    description: string;
    techStack: string[];
    category: ProjectCategory;
    featured?: boolean;
    playStoreUrl?: string;
    githubUrl?: string;
    iconKey: ProjectIconKey;
}

// Project data for portfolio showcase
export const projects: Project[] = [
    {
        id: "sada-e-qalam",
        title: "Sada E Qalam",
        role: "Complete Build from Scratch",
        description:
            "A comprehensive Islamic learning platform architected and built from the ground up with Jetpack Compose, Clean Architecture, and reactive Kotlin state management.",
        techStack: [
            "Kotlin",
            "Jetpack Compose",
            "Clean Architecture",
            "MVVM",
            "Hilt",
            "Coroutines",
            "Flow",
            "Firebase",
            "Material Design 3",
        ],
        category: "play-store",
        featured: true,
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.sadaeqalam&hl=en_IN",
        iconKey: "book",
    },
    {
        id: "sgem-plus-global",
        title: "SGEmplus Global",
        role: "Feature Updates & Enhancement",
        description:
            "Production educational platform enhanced with modern networking, offline caching, and performance optimizations.",
        techStack: ["Kotlin", "XML", "Android SDK", "Retrofit", "Room", "Coroutines", "REST API", "SQLite", "Material Design"],
        category: "play-store",
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.sgemplusglobal&hl=en_IN",
        iconKey: "graduation",
    },
    {
        id: "islamic-gyan",
        title: "Islamic Gyan",
        role: "Maintenance & Updates",
        description:
            "Islamic education application maintained and modernized with Room persistence, Coroutines, and UI refinements.",
        techStack: ["Kotlin", "XML", "Firebase", "Room", "Coroutines", "AdMob", "Material UI", "Material Design"],
        category: "play-store",
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.shakirgyan.newmadarsa.learning&hl=en_IN",
        iconKey: "moon",
    },
    {
        id: "banking-app-ui",
        title: "BankingAppUI",
        role: "Jetpack Compose UI Project",
        description:
            "Modern bank app UI created with Jetpack Compose in Android Studio, showcasing clean financial screens and responsive layouts.",
        techStack: ["Kotlin", "Jetpack Compose", "Material Design 3", "Android Studio"],
        category: "open-source",
        githubUrl: "https://github.com/Msaif09/BankingAppUI",
        iconKey: "landmark",
    },
    {
        id: "2e-file-encryption",
        title: "2E-FILE-ENCRYPTION",
        role: "Android Security App",
        description:
            "Android app that encrypts and decrypts files using AES (128, 192, and 256-bit keys) to protect sensitive documents and images.",
        techStack: ["Java", "Android SDK", "AES Encryption", "Cryptography", "Material Design"],
        category: "open-source",
        githubUrl: "https://github.com/Msaif09/2E-FILE-ENCRYPTION",
        iconKey: "shield",
    },
];
