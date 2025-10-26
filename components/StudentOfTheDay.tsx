import React, { useMemo } from 'react';
import type { Student } from '../types';

interface StudentOfTheDayProps {
    students: Student[];
}

const StudentOfTheDay: React.FC<StudentOfTheDayProps> = ({ students }) => {
    const studentOfTheDay = useMemo(() => {
        if (students.length === 0) return null;
        // Simple logic: student with most points. Can be randomized or based on recent activity.
        return [...students].sort((a, b) => b.points - a.points)[0];
    }, [students]);

    if (!studentOfTheDay) {
        return (
            <div className="text-center p-6 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-lg shadow-inner">
                <p className="text-gray-500 dark:text-gray-400">Shto nxënës për të parë nxënësin e ditës!</p>
            </div>
        );
    }

    return (
        <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/50 dark:to-indigo-900/50 rounded-lg shadow-lg relative overflow-hidden">
            <div className="absolute -top-8 -right-8 text-yellow-300/30 dark:text-yellow-400/20 text-9xl">
                <i className="fas fa-sun"></i>
            </div>
            <div className="relative z-10">
                {studentOfTheDay.avatar ? (
                    <img src={studentOfTheDay.avatar} alt={studentOfTheDay.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-white dark:border-gray-600 shadow-md" />
                ) : (
                    <span className="flex items-center justify-center w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-4 border-4 border-white dark:border-gray-600 shadow-md">
                        <i className="fas fa-user text-4xl text-gray-500"></i>
                    </span>
                )}
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{studentOfTheDay.name}</h3>
                <p className="text-indigo-500 dark:text-indigo-300 font-semibold">me {studentOfTheDay.points} pikë!</p>
            </div>
        </div>
    );
};

export default StudentOfTheDay;
