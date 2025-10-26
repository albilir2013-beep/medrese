import React from 'react';
import type { Student } from '../types';

interface LeaderboardProps {
    students: Student[];
}

const getTrophy = (index: number) => {
    switch (index) {
        case 0: return <i className="fas fa-trophy text-yellow-400"></i>;
        case 1: return <i className="fas fa-medal text-gray-400"></i>;
        case 2: return <i className="fas fa-award text-yellow-600"></i>;
        default: return <span className="text-gray-500">{index + 1}</span>;
    }
};

const rankStyles = [
    'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900/50 dark:to-yellow-800/50 border-yellow-400', // 1st
    'bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700/80 dark:to-gray-600/80 border-gray-400',       // 2nd
    'bg-gradient-to-r from-orange-200 to-amber-200 dark:from-orange-900/50 dark:to-amber-800/50 border-orange-500', // 3rd
];


const Leaderboard: React.FC<LeaderboardProps> = ({ students }) => {
    return (
        <ul className="space-y-3">
            {students.map((student, index) => (
                <li
                    key={student.id}
                    className={`flex items-center justify-between p-3 rounded-lg shadow-sm border-l-4 transition-transform transform hover:scale-102 ${rankStyles[index] || 'bg-gray-50 dark:bg-gray-700/50 border-transparent'}`}
                >
                    <div className="flex items-center space-x-3">
                        <span className="text-xl w-6 text-center font-bold">{getTrophy(index)}</span>
                        {student.avatar ? (
                            <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover" />
                        ) : (
                            <span className="flex items-center justify-center w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full">
                                <i className="fas fa-user text-sm text-gray-500"></i>
                            </span>
                        )}
                        <span className="font-medium">{student.name}</span>
                    </div>
                    <span className="font-bold text-lg text-green-500">{student.points} pikë</span>
                </li>
            ))}
        </ul>
    );
};

export default Leaderboard;
