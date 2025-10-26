

import React from 'react';
import type { Student } from '../types';

interface StudentListProps {
    students: Student[];
    onSelectStudent: (student: Student) => void;
    onDeleteStudent: (id: number) => void;
    userRole: 'admin' | 'viewer';
}

const StudentList: React.FC<StudentListProps> = ({ students, onSelectStudent, onDeleteStudent, userRole }) => {
    return (
        <div className="space-y-4">
            {students.length === 0 ? (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">Nuk ka nxënës të shtuar ende.</p>
            ) : (
                students.map(student => {
                    const totalComments = student.achievements.reduce((acc, ach) => acc + (ach.comments?.length || 0), 0);

                    return (
                        <div key={student.id} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg shadow-sm p-4 flex flex-col md:flex-row md:items-center md:justify-between group hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-all duration-200">
                            {/* Student Info: Avatar + Name */}
                            <div className="flex items-center gap-4 mb-4 md:mb-0 w-full md:w-2/5">
                                {student.avatar ? (
                                    <img src={student.avatar} alt={student.name} className="w-12 h-12 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600 transition-all duration-200 group-hover:ring-2 group-hover:ring-blue-400" />
                                ) : (
                                    <span className="flex items-center justify-center w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full transition-all duration-200 group-hover:ring-2 group-hover:ring-blue-400">
                                        <i className="fas fa-user text-xl text-gray-500"></i>
                                    </span>
                                )}
                                <span className="font-bold text-lg text-gray-800 dark:text-gray-100">{student.name}</span>
                            </div>

                            {/* Points Info */}
                            <div className="flex justify-between items-center mb-4 md:mb-0 w-full md:w-1/5 md:justify-center">
                                <span className="font-semibold text-gray-600 dark:text-gray-400 md:hidden">Pikët:</span>
                                <span className="font-bold text-xl text-blue-500">{student.points}</span>
                            </div>
                            
                            {/* Actions */}
                            <div className="flex justify-end items-center gap-2 w-full md:w-2/5">
                                {totalComments > 0 && (
                                    <button
                                        onClick={() => onSelectStudent(student)}
                                        className="flex items-center gap-1.5 text-sm bg-gray-200 dark:bg-gray-600 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                                        aria-label={`${totalComments} komente të reja`}
                                        title={`${totalComments} Komente`}
                                    >
                                        <i className="fas fa-comment-dots"></i>
                                        <span>{totalComments}</span>
                                    </button>
                                )}
                                <button
                                    onClick={() => onSelectStudent(student)}
                                    className="bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-600 hover:to-teal-500 text-white font-bold py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md flex-grow md:flex-grow-0"
                                    aria-label={`Shiko profilin e ${student.name}`}
                                >
                                    Shiko Profilin
                                </button>
                                {userRole === 'admin' && (
                                    <button
                                        onClick={() => onDeleteStudent(student.id)}
                                        className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
                                        aria-label={`Fshi ${student.name}`}
                                    >
                                        <i className="fas fa-trash-alt"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })
            )}
        </div>
    );
};

export default StudentList;