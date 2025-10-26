

export type AchievementType = 'academic' | 'sports' | 'art' | 'social' | 'other';

export interface Comment {
    id: number;
    author?: string;
    text: string;
    date: string;
}

export interface Achievement {
    id: number;
    description: string;
    points: number;
    type: AchievementType;
    date: string;
    comments?: Comment[];
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string; // e.g., 'fas fa-book-reader'
    threshold: (student: Student) => boolean;
}

export interface Student {
    id: number;
    name: string;
    avatar?: string;
    points: number;
    achievements: Achievement[];
    badges: Badge[];
    profileThemeColor?: string;
}

export interface Challenge {
    id: number;
    title: string;
    description: string;
    points: number;
    icon: string;
}

export type Role = 'admin' | 'parent';

export interface User {
    email: string;
    role: Role;
}

export type ActiveView = 'dashboard' | 'leaderboard' | 'challenges' | 'manageStudents';