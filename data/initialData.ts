import type { Student } from '../types';

export const initialStudents: Student[] = [
    {
        id: 1,
        name: 'Ana Hoxha',
        avatar: 'https://i.pravatar.cc/150?img=1',
        points: 120,
        achievements: [
            { id: 1, description: 'Pjesëmarrje në olimpiadën e matematikës', points: 50, type: 'academic', date: '2023-10-15' },
            { id: 2, description: 'Ndihmoi në organizimin e ditës së shkollës', points: 20, type: 'social', date: '2023-09-20' },
            { id: 3, description: 'Vendi i parë në garën e vrapimit', points: 50, type: 'sports', date: '2023-10-05' },
        ],
        badges: [],
    },
    {
        id: 2,
        name: 'Besnik Krasniqi',
        avatar: 'https://i.pravatar.cc/150?img=2',
        points: 85,
        achievements: [
            { id: 4, description: 'Projekt shkencor i dalluar', points: 60, type: 'academic', date: '2023-10-12' },
            { id: 5, description: 'Pjesëmarrje në ekipin e basketbollit', points: 25, type: 'sports', date: '2023-09-28' },
        ],
        badges: [],
    },
    {
        id: 3,
        name: 'Drita Gashi',
        avatar: 'https://i.pravatar.cc/150?img=3',
        points: 150,
        achievements: [
            { id: 6, description: 'Fituese e konkursit të artit', points: 70, type: 'art', date: '2023-10-18' },
            { id: 7, description: 'Vullnetare në pastrimin e parkut', points: 30, type: 'social', date: '2023-10-01' },
            { id: 8, description: 'Eseja më e mirë e muajit', points: 50, type: 'academic', date: '2023-09-15' },
        ],
        badges: [],
    },
     {
        id: 4,
        name: 'Flamur Berisha',
        avatar: 'https://i.pravatar.cc/150?img=4',
        points: 40,
        achievements: [
            { id: 9, description: 'Përmirësim i dukshëm në lëndën e historisë', points: 40, type: 'academic', date: '2023-10-20' },
        ],
        badges: [],
    },
];
