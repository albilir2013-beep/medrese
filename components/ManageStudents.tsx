import React from 'react';
import type { Student } from '../types';

interface ManageStudentsProps {
    students: Student[];
    onEdit: (student: Student) => void;
    onDelete: (id: number) => void;
}

const ManageStudents: React.FC<ManageStudentsProps> = ({ students, onEdit, onDelete }) => {
    return (
        <div className="space-y-4">
            {students.length === 0 ? (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">Nuk ka nxënës për të menaxhuar.</p>
            ) : (
                [...students].sort((a, b) => a.name.localeCompare(b.name)).map(student => (
                    <div key={student.id} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg shadow-sm p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        {/* Student Info */}
                        <div className="flex items-center gap-4">
                            {student.avatar ? (
                                <img src={student.avatar} alt={student.name} className="w-12 h-12 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600" />
                            ) : (
                                <span className="flex items-center justify-center w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full">
                                    <i className="fas fa-user text-xl text-gray-500"></i>
                                </span>
                            )}
                            <span className="font-bold text-lg text-gray-800 dark:text-gray-100">{student.name}</span>
                        </div>
                        
                        {/* Actions */}
                        <div className="flex items-center justify-end gap-2 flex-shrink-0">
                            <button
                                onClick={() => onEdit(student)}
                                className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
                                aria-label={`Ndrysho ${student.name}`}
                            >
                                <i className="fas fa-pencil-alt"></i>
                            </button>
                            <button
                                onClick={() => onDelete(student.id)}
                                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
                                aria-label={`Fshi ${student.name}`}
                            >
                                <i className="fas fa-trash-alt"></i>
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default ManageStudents;
