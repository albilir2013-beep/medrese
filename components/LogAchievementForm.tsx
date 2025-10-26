import React, { useState } from 'react';
import type { Student, AchievementType } from '../types';

interface LogAchievementFormProps {
    students: Student[];
    onLogAchievement: (studentId: number, achievement: { description: string; points: number; type: AchievementType }) => void;
}

const LogAchievementForm: React.FC<LogAchievementFormProps> = ({ students, onLogAchievement }) => {
    const [studentId, setStudentId] = useState<number | ''>('');
    const [description, setDescription] = useState('');
    const [points, setPoints] = useState<number | ''>('');
    const [type, setType] = useState<AchievementType>('academic');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (studentId !== '' && description.trim() && points !== '' && points > 0) {
            onLogAchievement(Number(studentId), { description, points: Number(points), type });
            setStudentId('');
            setDescription('');
            setPoints('');
            setType('academic');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="studentSelect" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Zgjidh Nxënësin
                </label>
                <select
                    id="studentSelect"
                    value={studentId}
                    onChange={(e) => setStudentId(Number(e.target.value))}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                    required
                >
                    <option value="" disabled>Zgjidh një nxënës</option>
                    {students.map(student => (
                        <option key={student.id} value={student.id}>{student.name}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="achievementType" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Lloji i Arritjes
                </label>
                <select
                    id="achievementType"
                    value={type}
                    onChange={(e) => setType(e.target.value as AchievementType)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                    required
                >
                    <option value="academic">Akademike</option>
                    <option value="sports">Sportive</option>
                    <option value="art">Artistike</option>
                    <option value="social">Sociale</option>
                    <option value="other">Tjetër</option>
                </select>
            </div>
            <div>
                <label htmlFor="achievementDescription" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Përshkrimi i Arritjes
                </label>
                <input
                    type="text"
                    id="achievementDescription"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="p.sh. Fitues i konkursit..."
                    className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                />
            </div>
            <div>
                <label htmlFor="achievementPoints" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Pikët e Fitura
                </label>
                <input
                    type="number"
                    id="achievementPoints"
                    value={points}
                    onChange={(e) => setPoints(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="p.sh. 50"
                    className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                    min="1"
                />
            </div>
            <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity duration-200 shadow-md"
            >
                <i className="fas fa-plus-circle mr-2"></i>Regjistro Arritjen
            </button>
        </form>
    );
};

export default LogAchievementForm;
