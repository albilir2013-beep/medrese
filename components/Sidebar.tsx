import React from 'react';
import type { ActiveView } from '../types';

interface SidebarProps {
    activeView: ActiveView;
    onNavigate: (view: ActiveView) => void;
    onLogout: () => void;
    isOpen: boolean;
    onClose: () => void;
    logoSrc: string;
    userRole: 'admin' | 'viewer';
}

const NavLink: React.FC<{
    icon: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
    const baseClasses = "flex items-center w-full px-4 py-3 text-lg rounded-lg transition-colors duration-200";
    const activeClasses = "bg-blue-600 text-white shadow-lg";
    const inactiveClasses = "text-gray-400 hover:bg-gray-700 hover:text-white";

    return (
        <button onClick={onClick} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
            <i className={`${icon} w-8 text-center`}></i>
            <span className="ml-3">{label}</span>
        </button>
    );
};

const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate, onLogout, isOpen, onClose, logoSrc, userRole }) => {
    return (
        <>
            <div
                className={`fixed inset-0 bg-black bg-opacity-60 z-30 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                aria-hidden="true"
            ></div>

            <aside className={`fixed top-0 left-0 h-full w-64 bg-gray-800 dark:bg-black text-white flex flex-col p-4 z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 lg:w-72 shadow-2xl`}>
                <div className="flex items-center justify-center py-4 mb-6 border-b border-gray-700">
                     <img src={logoSrc} alt="Logo" className="h-12 w-12 rounded-lg dark:invert-[.85]" />
                    <span className="text-2xl font-bold ml-3">Medresapp</span>
                </div>

                <nav className="flex-grow space-y-3">
                    <NavLink icon="fas fa-th-large" label="Paneli" isActive={activeView === 'dashboard'} onClick={() => onNavigate('dashboard')} />
                    <NavLink icon="fas fa-trophy" label="Klasifikimi" isActive={activeView === 'leaderboard'} onClick={() => onNavigate('leaderboard')} />
                    <NavLink icon="fas fa-tasks" label="Misionet" isActive={activeView === 'challenges'} onClick={() => onNavigate('challenges')} />
                    {userRole === 'admin' && (
                        <NavLink icon="fas fa-users-cog" label="Menaxho Nxënësit" isActive={activeView === 'manageStudents'} onClick={() => onNavigate('manageStudents')} />
                    )}
                </nav>

                <div className="mt-auto">
                    <button
                        onClick={onLogout}
                        className="flex items-center w-full px-4 py-3 text-lg text-red-400 rounded-lg hover:bg-red-800/50 hover:text-red-300 transition-colors"
                    >
                        <i className="fas fa-sign-out-alt w-8 text-center"></i>
                        <span className="ml-3">Dil</span>
                    </button>
                </div>
            </aside>
        </>
    );
};
export default Sidebar;