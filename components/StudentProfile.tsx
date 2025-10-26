

import React, { useState } from 'react';
import type { Student, Comment } from '../types';

interface StudentProfileProps {
    student: Student | null;
    onClose: () => void;
    onUpdateTheme: (studentId: number, color: string) => void;
    onDeleteAchievement: (studentId: number, achievementId: number) => void;
    userRole: 'admin' | 'viewer';
    onAddComment: (studentId: number, achievementId: number, text: string) => void;
    onDeleteComment: (studentId: number, achievementId: number, commentId: number) => void;
}

const achievementTypeDetails: { [key: string]: { icon: string; color: string; label: string } } = {
    academic: { icon: 'fas fa-graduation-cap', color: 'text-blue-500', label: 'Akademike' },
    sports: { icon: 'fas fa-futbol', color: 'text-green-500', label: 'Sportive' },
    art: { icon: 'fas fa-palette', color: 'text-purple-500', label: 'Artistike' },
    social: { icon: 'fas fa-users', color: 'text-orange-500', label: 'Sociale' },
    other: { icon: 'fas fa-star', color: 'text-yellow-500', label: 'Tjetër' },
};

const CommentForm: React.FC<{ studentId: number; achievementId: number; onAddComment: (studentId: number, achievementId: number, text: string) => void; }> = ({ studentId, achievementId, onAddComment }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAddComment(studentId, achievementId, text);
        setText('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex items-start space-x-2 mt-2">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Shkruaj një koment..."
                className="flex-grow text-xs px-2 py-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
            />
            <button type="submit" className="text-xs bg-blue-500 hover:bg-blue-600 text-white font-semibold px-3 py-1 rounded-md transition-colors">Dërgo</button>
        </form>
    );
};


const StudentProfile: React.FC<StudentProfileProps> = ({ student, onClose, onUpdateTheme, onDeleteAchievement, userRole, onAddComment, onDeleteComment }) => {
    if (!student) return null;

    const earnedBadges = student.badges;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 transition-opacity" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-2xl mx-4 my-8 overflow-hidden transform transition-all" onClick={e => e.stopPropagation()}>
                <div className="p-6 relative">
                     <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                        <i className="fas fa-times text-2xl"></i>
                    </button>
                    <div className="flex items-center space-x-6">
                        {student.avatar ? (
                             <img src={student.avatar} alt={student.name} className="w-24 h-24 rounded-full object-cover border-4 border-gray-200 dark:border-gray-600 shadow-lg" />
                        ) : (
                            <span className="flex items-center justify-center w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full border-4 border-gray-200 dark:border-gray-600 shadow-lg">
                                <i className="fas fa-user text-4xl text-gray-500"></i>
                            </span>
                        )}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{student.name}</h2>
                            <p className="text-xl font-semibold text-blue-500">{student.points} Pikë Totale</p>
                        </div>
                    </div>
                </div>

                <div className="px-6 pb-6">
                    <h3 className="text-xl font-semibold mb-3 text-gray-700 dark:text-gray-200 border-b pb-2">Simbolet e Fituara</h3>
                    {earnedBadges.length > 0 ? (
                         <div className="flex flex-wrap gap-4">
                            {earnedBadges.map(badge => (
                                <div key={badge.id} className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg w-28" title={badge.description}>
                                    <i className={`${badge.icon} text-3xl text-yellow-500`}></i>
                                    <p className="text-xs font-semibold mt-2 text-gray-600 dark:text-gray-300">{badge.name}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400">Ende nuk ka fituar ndonjë simbol.</p>
                    )}
                </div>

                <div className="px-6 pb-6">
                     <h3 className="text-xl font-semibold mb-3 text-gray-700 dark:text-gray-200 border-b pb-2">Arritjet & Komentet</h3>
                     <div className="max-h-64 overflow-y-auto pr-2">
                        <ul className="space-y-3">
                            {student.achievements.length > 0 ? (
                                [...student.achievements].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(ach => {
                                    const details = achievementTypeDetails[ach.type];
                                    return (
                                        <React.Fragment key={ach.id}>
                                            <li className="group flex items-center justify-between space-x-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-t-md">
                                                <div className="flex items-start space-x-4 flex-grow">
                                                    <div className={`w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full bg-opacity-20 ${details.color.replace('text-','bg-')}`}>
                                                    <i className={`${details.icon} ${details.color}`}></i>
                                                    </div>
                                                    <div className="flex-grow">
                                                        <p className="font-medium text-gray-800 dark:text-gray-100">{ach.description}</p>
                                                        <div className="flex justify-between items-center mt-1">
                                                            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{details.label} &bull; {new Date(ach.date).toLocaleDateString()}</span>
                                                            <span className="font-bold text-green-500">+{ach.points} pikë</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                {userRole === 'admin' && (
                                                    <button 
                                                        onClick={() => onDeleteAchievement(student.id, ach.id)}
                                                        className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-400 ml-2 px-2"
                                                        title="Fshi Arritjen"
                                                        aria-label="Fshi Arritjen"
                                                    >
                                                        <i className="fas fa-trash-alt"></i>
                                                    </button>
                                                )}
                                            </li>
                                             <div className="pl-8 pr-2 pb-3 -mt-1 bg-gray-50 dark:bg-gray-700/50 rounded-b-md">
                                                 <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-md">
                                                    {ach.comments && ach.comments.length > 0 ? (
                                                        <ul className="space-y-1 mb-2 max-h-24 overflow-y-auto">
                                                            {ach.comments.map(comment => (
                                                                <li key={comment.id} className="text-xs flex justify-between items-center group">
                                                                    <span className="text-gray-600 dark:text-gray-300">{comment.text}</span>
                                                                    {userRole === 'admin' && (
                                                                        <button 
                                                                            onClick={() => onDeleteComment(student.id, ach.id, comment.id)}
                                                                            className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-400 transition-opacity ml-2 p-1"
                                                                            aria-label="Fshi komentin"
                                                                        >
                                                                            <i className="fas fa-times"></i>
                                                                        </button>
                                                                    )}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    ) : (
                                                         <p className="text-xs text-center text-gray-500 dark:text-gray-400 py-1">Nuk ka komente.</p>
                                                    )}
                                                    <CommentForm studentId={student.id} achievementId={ach.id} onAddComment={onAddComment} />
                                                </div>
                                            </div>
                                        </React.Fragment>
                                    );
                                })
                            ) : (
                                <p className="text-sm text-gray-500 dark:text-gray-400">Nuk ka arritje të regjistruara.</p>
                            )}
                        </ul>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;