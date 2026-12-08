export interface Project {
    id: string;
    title: string;
    role: string;
    description: string;
    techStack: string[];
    playStoreUrl?: string;
    githubUrl?: string;
    appIcon: string;
}

// Project data for portfolio showcase
export const projects: Project[] = [
    {
        id: "sada-e-qalam",
        title: "Sada E Qalam",
        role: "Complete Build from Scratch",
        description: "A comprehensive Islamic learning platform built from ground up",
        techStack: ["Kotlin", "Jetpack Compose", "Clean Architecture", "MVVM", "Hilt", "Coroutines", "Flow", "Firebase", "Material Design 3"],
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.sadaeqalam&hl=en_IN",
        appIcon: "📚",
    },
    {
        id: "sgem-plus-global",
        title: "SGEmplus Global",
        role: "Feature Updates & Enhancement",
        description: "Educational platform with enhanced features and performance improvements",
        techStack: ["Kotlin", "XML", "Android SDK", "Retrofit", "Room", "Coroutines", "REST API", "SQLite", "Material Design"],
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.sgemplusglobal&hl=en_IN",
        appIcon: "🎓",
    },
    {
        id: "islamic-gyan",
        title: "Islamic Gyan",
        role: "Maintenance & Updates",
        description: "Islamic education app with modern updates and bug fixes",
        techStack: ["Kotlin", "XML", "Firebase", "Room", "Coroutines", "AdMob", "Material UI", "Material Design"],
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.shakirgyan.newmadarsa.learning&hl=en_IN",
        appIcon: "🕌",
    },
    {
        id: "banking-app-ui",
        title: "BankingAppUI",
        role: "Jetpack Compose UI Project",
        description: "Modern bank app UI created with Jetpack Compose in Android Studio, showcasing clean financial screens and responsive layouts",
        techStack: ["Kotlin", "Jetpack Compose", "Material Design 3", "Android Studio"],
        githubUrl: "https://github.com/Msaif09/BankingAppUI",
        appIcon: "🏦",
    },
    {
        id: "2e-file-encryption",
        title: "2E-FILE-ENCRYPTION",
        role: "Android Security App",
        description: "Android app that encrypts and decrypts files using AES (128, 192, and 256-bit keys) to protect sensitive documents and images",
        techStack: ["Java", "Android SDK", "AES Encryption", "Cryptography", "Material Design"],
        githubUrl: "https://github.com/Msaif09/2E-FILE-ENCRYPTION",
        appIcon: "🔐",
    },
];
