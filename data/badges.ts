import type { Badge, Student } from '../types';

export const badges: Badge[] = [
    {
        id: 'academic_star',
        name: 'Ylli Akademik',
        description: 'Fito mbi 100 pikë në arritje akademike.',
        icon: 'fas fa-star',
        threshold: (student: Student) => student.achievements.filter(a => a.type === 'academic').reduce((sum, a) => sum + a.points, 0) >= 100,
    },
    {
        id: 'sports_champion',
        name: 'Kampion Sporti',
        description: 'Fito mbi 75 pikë në arritje sportive.',
        icon: 'fas fa-trophy',
        threshold: (student: Student) => student.achievements.filter(a => a.type === 'sports').reduce((sum, a) => sum + a.points, 0) >= 75,
    },
    {
        id: 'art_virtuoso',
        name: 'Virtuoz Arti',
        description: 'Fito mbi 75 pikë në arritje artistike.',
        icon: 'fas fa-palette',
        threshold: (student: Student) => student.achievements.filter(a => a.type === 'art').reduce((sum, a) => sum + a.points, 0) >= 75,
    },
    {
        id: 'community_hero',
        name: 'Hero i Komunitetit',
        description: 'Fito mbi 50 pikë në arritje sociale.',
        icon: 'fas fa-users',
        threshold: (student: Student) => student.achievements.filter(a => a.type === 'social').reduce((sum, a) => sum + a.points, 0) >= 50,
    },
    {
        id: 'point_master_100',
        name: 'Mjeshtër 100 Pikësh',
        description: 'Arrij 100 pikë totale.',
        icon: 'fas fa-award',
        threshold: (student: Student) => student.points >= 100,
    },
    {
        id: 'point_master_200',
        name: 'Mjeshtër 200 Pikësh',
        description: 'Arrij 200 pikë totale.',
        icon: 'fas fa-medal',
        threshold: (student: Student) => student.points >= 200,
    },
];
