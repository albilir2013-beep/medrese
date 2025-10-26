
import React, { useState } from 'react';
import { challenges } from '../data/challenges';
import type { Student, Challenge, AchievementType } from '../types';

interface ChallengesProps {
    students: Student[];
    onLogAchievement: (studentId: number, achievement: { description: string; points: number; type: AchievementType }) => void;
    userRole: 'admin' | 'viewer';
}

const Challenges: React.FC<ChallengesProps> = ({ students, onLogAchievement, userRole }) => {
    const [selectedStudentId, setSelectedStudentId] = useState<number | ''>('');
    const [completedMessage, setCompletedMessage] = useState<string>('');

    const handleCompleteChallenge = (challenge: Challenge) => {
        if (selectedStudentId === '') {
            alert('Ju lutem zgjidhni një nxënës fillimisht!');
            return;
        }
        
        const studentName = students.find(s => s.id === selectedStudentId)?.name || '';

        onLogAchievement(Number(selectedStudentId), {
            description: `Përfundoi misionin: ${challenge.title}`,
            points: challenge.points,
            type: 'other'
        });

        setCompletedMessage(`Suksese! ${challenge.points} pikë iu shtuan nxënësit ${studentName}.`);
        setTimeout(() => setCompletedMessage(''), 3000); // Fshih mesazhin pas 3 sekondash
    };

    return (
        <div>
            {userRole === 'admin' && (
                <div className="mb-6">
                    <label htmlFor="studentSelectChallenge" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Zgjidhni nxënësin për të regjistruar misionin
                    </label>
                    <select
                        id="studentSelectChallenge"
                        value={selectedStudentId}
                        onChange={(e) => setSelectedStudentId(e.target.value ? Number(e.target.value) : '')}
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                    >
                        <option value="" disabled>Zgjidh një nxënës...</option>
                        {students.map(student => (
                            <option key={student.id} value={student.id}>{student.name}</option>
                        ))}
                    </select>
                </div>
            )}

            {completedMessage && (
                 <div className="mb-4 p-3 bg-green-100 dark:bg-green-900/50 border border-green-400 text-green-800 dark:text-green-200 rounded-lg text-center transition-opacity duration-300">
                    {completedMessage}
                </div>
            )}

            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {challenges.map(challenge => (
                    <div key={challenge.id} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg shadow-sm flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="text-purple-500 text-2xl w-8 text-center">
                                <i className={challenge.icon}></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800 dark:text-gray-100">{challenge.title}</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{challenge.description}</p>
                            </div>
                        </div>
                        {userRole === 'admin' && (
                            <button
                                onClick={() => handleCompleteChallenge(challenge)}
                                disabled={!selectedStudentId}
                                className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed text-sm"
                                aria-label={`Jep ${challenge.points} pikë për ${challenge.title}`}
                            >
                               Jep Pikët (+{challenge.points})
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Challenges;