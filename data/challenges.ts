import type { Challenge } from '../types';

export const challenges: Challenge[] = [
    {
        id: 1,
        title: 'Lexuesi i Javes',
        description: 'Lexo një libër këtë javë dhe shkruaj një përmbledhje të shkurtër.',
        points: 20,
        icon: 'fas fa-book-open',
    },
    {
        id: 2,
        title: 'Matematikani i Ditës',
        description: 'Zgjidh problemin e ditës në matematikë.',
        points: 15,
        icon: 'fas fa-calculator',
    },
    {
        id: 3,
        title: 'Aktiviteti Sportiv',
        description: 'Merr pjesë në një aktivitet sportiv pas mësimit.',
        points: 25,
        icon: 'fas fa-futbol',
    },
    {
        id: 4,
        title: 'Ndihmë Shokut',
        description: 'Ndihmo një shok klase që ka vështirësi në një lëndë.',
        points: 30,
        icon: 'fas fa-hands-helping',
    },
];
