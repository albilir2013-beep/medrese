import React, { useState, useEffect, useMemo } from 'react';
import StudentList from './components/StudentList';
import Leaderboard from './components/Leaderboard';
import AddStudentForm from './components/AddStudentForm';
import LogAchievementForm from './components/LogAchievementForm';
import StudentProfile from './components/StudentProfile';
import StudentOfTheDay from './components/StudentOfTheDay';
import Challenges from './components/Challenges';
import Modal from './components/Modal';
import AuthPage from './components/RoleSelection';
import CustomizeHeaderModal from './components/CustomizeHeaderModal';
import CustomizeLogoModal from './components/CustomizeLogoModal';
import Sidebar from './components/Sidebar';
import ManageStudents from './components/ManageStudents';
import EditStudentForm from './components/EditStudentForm';
import { initialStudents } from './data/initialData';
import { badges } from './data/badges';
import type { Student, Achievement, AchievementType, Comment, User, Role, ActiveView } from './types';
import './index.css';

const defaultLogoBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABcc8IOAAAAAXNSR0IArs4c6QAAEbFJREFUeF7tW3tQVNcZ/ne9C2AX9wXyAIoi3mI8iho7jR2nTR/To5m02enUMk3Tadp0knaSTtNpy9g225m2fMhGzNiME20z2knsbLKABlE8BY9XEF4UKO+97LL3vu+H3bDAcckuhL3fn/N/l7t7z+f7O5/z/s75PB8ihBBCCCGEEEIIIYQQQgghhBBCCH+nSBp/4gA8/vjj+Pnll6NVVdG/e++9F19++aV2iBC5OQDSk5+Ex+PBMAzq3bFjRzRu3FjVszweDyIiYmJjYxETE8NkMqm6C97e3s7+/v4V3x8ZGZk/f/5kMpl++eWXaNSoUWr9+vWjUqVK/frrr9GgQYPw8PDs/2/btm147LHH/vjjj+jUqVN2c3OzW7du1KhRo/j4+NjY2LCxsWHatGlDhgwZMmTISpUqVatWbdiwYX379q1atWrevHnFxcVXr15NnDhxypQp06dPX758+d69e4cNG9awYcN169bNnDmzXbt2TZo0qV69ej179kybNm1ubm5wcHD16tXr169v1apV+/btq1evXrJkybx58+bOnfv777+/adOme/fuDQwMzMvLKysra9myZQDgL7/8snDhwoYNG9avXz9v3rwcHR1DqVTOnj1bUFBQXV29YsWKWbNmJSYmpqamVlZWbtmy5c6dO4sXL54xY8a0adOmTJny3Xff7devX+fOnevXr1+rVq3ff//9119/ff/+/YGBgREREb6+vrW1tQEBAbGxsZmZmUeOHDljxoyJEycOGTKEQqHExcUBAD8/P9++fTs7OzswMHB4ePj6+nrhwoXffvvtp59+Onny5Nzc3LKysqNHj169evXhw4dDhgz58ssvb926NXbs2JSUlLfeeuvMmTOfPn1q27Ztbm7u0aNHkyZNKioq+vXXX5cuXdrY2NixY0dJSUlpaWl2dnZpaWllZWVTU9P06dMHDx7ctWtXfn5+f3//2bNnZ8+evX79+rS0tNOnT09OTs7Ly7t06dLIyMjw8PCSkpK0tLTp06cXFBQ0NDQEBATs27evrq4OAA4ODn7++eenT5+ePHnywoULW7duHTt2rKSkpKSkJCcnp7y8/NixY52dnePj4wsLC1u3bt2xY0dDQ0OVSgUAzMzMHDx4cNeuXYePHs3MzDQYDAzDmDFjRkdHJyYmzp8/f/DgwYULF2bPnh0ZGXnr1q1FixYtWLCAP/zhD7Nmzfrss8/ef/99gYGBcXFxAQEB0dHR0dHRc+bM2bFjx549e0aNGvXJJ59MmDCBP/3pT+PHjz979mzlypWhoaEhISFjxoypU6cuKytbu3Zt9OjRR48effv27cGDB1++fFmwYMGRRx5p8ODBixYtOn369M6dOwsLCxMSEgYGBiYmJubm5jY2NsbGxh4+fDh16tQDBw70798/ffr0+fPnv3nzplKptmzZMnPmzJUrV0aPHp2eni5rNRaLFRYWJiUl5eXllZSURFdX18jISH19fXx8/MmTJ2fOnLljx44bN25oaGhUVFRgYOCxY8dGRkaam5tra2t37949adKkzZs3V6lSBQCWlpa5ublJSUlevXqNGjWqpqZWUVExMTFxcnLy8/Nra2ubmprm5ua6urrOzs5hGF5eXq1btx49ejQ4OHjjxo3+/v5paWljY2OmpqaHDx8uLCxUVFTU1tbm5+ePj49XV1c7Ozvb29sLCwtzcnIDAwP5+fn5+flRUVFERMT8/PxFixbx8/OzsrJCoVCpVCoUClVVVSKRiEQirq6uhoaGubm5ubm55ubmqVOnVqlSpVq1alVVVVVVVVRU1OrVq9evX79+/fpVVVVAUFLS8ePHGxsbe3p6mpubGxoaCgoKgoODJSUlAwMDRkdHlZaWDh8+7O3tVVdXLywsnDhx4vDhw97e3lgsNjg4OG3atJKSkhYWFj09vUuXLg0NDW1tbWVlZTNnztx//32ZTObkyZNTp04dOXJkZWXloUOHgoKCGhoaBgYG1tbWtra21dXVlZWVDx8+XLt27YIFC4KCgtra2pqamuLi4pSUlLKysoqKirq6upqamu7u7hsbG6VSaW1tXVBQkJ2dPT09XVdX19XVlZWVvXr1qqioqKSkZNeuXYSEhNzc3Pz8/MzMzFmzZg0dOvTDDz/89ddfJ0yYEBAQEBgYmJCQEBQUFBQU5OnTp8uXLx8TE/Puu+/y8vLa2tra2trW1tZWVlZCQkJcXFxhYWF2dnZkZOTAgQNFRUWFhYVlZWWBgYEZGRmpqak5OTllZWVpaWlpafn6668PHjwYGBjY1NQkLi5ubW0NDg5+8ODBgIAAeXl5xcXFRUVFTU1Nz8/P3t7e1dXVwsLC3Nzczs7O0tJSgUAAwNTU1NDQUFNTU1JSMj4+PjY2NjY2VlRUZGJi4uzs7ODg4Ojo6O3t7ePj4+vr6+fn5+HhYWRkRFlZ2dq1axcuXLhkyZLx48c7OzsXLFgwevToOXPmrFy5UqlUvvrqK29vb1VVlUqlioqKDh061NLSkpaWNnPmzC+//DJmzJhhw4Y5OTlTpkwZPHhwYmJia2trycnJ1dVVgUBARETEx8ePjIzs3r1727ZtV69efefOHV1d3Z49e1xcXNOnT6+urq6vr3/06NFbt251dnbOnDmzq6vLxMSEhYV99NFHZ86cSUpKeuONN/Ly8hYsWDA6OppCodzc3Ozs7Nzc3C+++MLMzCwsLCwsLObNm3fy5ElFRUVarSZQqKur09XVRdYkSZIkSZIkSVLqKkOEEEL+f+kF2Jv67gAAAABJRU5CGRect";

const App: React.FC = () => {
    const [students, setStudents] = useState<Student[]>(() => {
        try {
            const savedStudents = localStorage.getItem('students');
            return savedStudents ? JSON.parse(savedStudents) : initialStudents;
        } catch (error) {
            console.error("Could not parse students from localStorage", error);
            return initialStudents;
        }
    });

    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [isAddStudentModalOpen, setIsAddStudentModalOpen] = useState(false);
    const [isLogAchievementModalOpen, setIsLogAchievementModalOpen] = useState(false);
    const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);
    const [isCustomizeLogoModalOpen, setIsCustomizeLogoModalOpen] = useState(false);
    const [isEditStudentModalOpen, setIsEditStudentModalOpen] = useState(false);
    const [studentToEdit, setStudentToEdit] = useState<Student | null>(null);
    const [activeView, setActiveView] = useState<ActiveView>('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    
    const [loggedInUser, setLoggedInUser] = useState<User | null>(() => {
        try {
            const user = localStorage.getItem('loggedInUser');
            return user ? JSON.parse(user) : null;
        } catch {
            return null;
        }
    });

    const [headerStyle, setHeaderStyle] = useState<React.CSSProperties>({});
    const [logoSrc, setLogoSrc] = useState<string>(defaultLogoBase64);

    useEffect(() => {
        const savedHeader = localStorage.getItem('headerStyle');
        const savedLogo = localStorage.getItem('appLogo');
        if (savedLogo) {
            setLogoSrc(savedLogo);
        }
        if (savedHeader) {
            try {
                setHeaderStyle(JSON.parse(savedHeader));
            } catch {
                setHeaderStyle({});
            }
        }
    }, []);

    const [theme, setTheme] = useState(() => {
        if (localStorage.getItem('theme') === 'dark') return 'dark';
        if (localStorage.getItem('theme') === 'light') return 'light';
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
        return 'light';
    });

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    useEffect(() => {
        const studentsWithUpdatedBadges = students.map(student => {
             const newBadges = badges.filter(badge =>
                !student.badges.some(b => b.id === badge.id) && badge.threshold(student)
            );
            if (newBadges.length > 0) {
                return { ...student, badges: [...student.badges, ...newBadges] };
            }
            return student;
        });

        if (JSON.stringify(students) !== JSON.stringify(studentsWithUpdatedBadges)) {
             setStudents(studentsWithUpdatedBadges);
        }

        try {
            localStorage.setItem('students', JSON.stringify(studentsWithUpdatedBadges));
        } catch(error) {
            console.error("Could not save students to localStorage", error);
        }
    }, [students]);
    
    const handleLogin = (email: string): boolean => {
        try {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find((u: any) => u.email === email);
            if (user) {
                const userToSave: User = { email: user.email, role: user.role };
                localStorage.setItem('loggedInUser', JSON.stringify(userToSave));
                setLoggedInUser(userToSave);
                return true;
            }
            return false;
        } catch {
            return false;
        }
    };

    const handleRegister = (email: string, role: Role): boolean => {
        try {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            if (users.some((u: any) => u.email === email)) {
                return false; 
            }
            
            if (role === 'admin') {
                if (users.some((u: any) => u.role === 'admin')) {
                    return false;
                }
            }
            
            const newUser = { email, role };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
    
            const userToSave: User = { email, role };
            localStorage.setItem('loggedInUser', JSON.stringify(userToSave));
            setLoggedInUser(userToSave);
            return true;
        } catch {
            return false;
        }
    };
    

    const handleLogout = () => {
        localStorage.removeItem('loggedInUser');
        setLoggedInUser(null);
    };

    const handleUpdateHeader = (style: { image?: string; color?: string } | null) => {
        if (style === null) {
            setHeaderStyle({});
            localStorage.removeItem('headerStyle');
            setIsCustomizeModalOpen(false);
            return;
        }
        const newStyle: React.CSSProperties = {
            transition: 'background 0.5s ease-in-out',
        };
        if (style.image) {
            newStyle.backgroundImage = `url(${style.image})`;
            newStyle.backgroundSize = 'cover';
            newStyle.backgroundPosition = 'center';
        } else if (style.color) {
            newStyle.backgroundColor = style.color;
            newStyle.backgroundImage = 'none';
        }
        setHeaderStyle(newStyle);
        localStorage.setItem('headerStyle', JSON.stringify(newStyle));
        setIsCustomizeModalOpen(false);
    };
    
    const handleUpdateLogo = (newLogoBase64: string) => {
        setLogoSrc(newLogoBase64);
        try {
            localStorage.setItem('appLogo', newLogoBase64);
        } catch (error) {
            console.error("Could not save logo to localStorage", error);
            alert("Logoja është shumë e madhe për t'u ruajtur. Ju lutem zgjidhni një imazh më të vogël.");
        }
        setIsCustomizeLogoModalOpen(false);
    };

    const handleAddStudent = (name: string, avatar: string) => {
        const newStudent: Student = {
            id: Date.now(),
            name,
            avatar,
            points: 0,
            achievements: [],
            badges: [],
            profileThemeColor: 'blue',
        };
        setStudents(prev => [...prev, newStudent]);
    };
    
    const handleAddStudentAndCloseModal = (name: string, avatar: string) => {
        handleAddStudent(name, avatar);
        setIsAddStudentModalOpen(false);
    };

    const handleDeleteStudent = (id: number) => {
        if (window.confirm("Jeni i sigurt që doni të fshini këtë nxënës?")) {
            setStudents(prev => prev.filter(student => student.id !== id));
            if(selectedStudent?.id === id) {
                setSelectedStudent(null);
            }
        }
    };

    const handleEditStudent = (student: Student) => {
        setStudentToEdit(student);
        setIsEditStudentModalOpen(true);
    };
    
    const handleUpdateStudent = (studentId: number, data: { name: string; avatar: string }) => {
        setStudents(prev => prev.map(s => s.id === studentId ? { ...s, name: data.name, avatar: data.avatar } : s));
        if (selectedStudent?.id === studentId) {
            setSelectedStudent(prev => prev ? { ...prev, name: data.name, avatar: data.avatar } : null);
        }
        setIsEditStudentModalOpen(false);
        setStudentToEdit(null);
    };
    
    const handleLogAchievement = (studentId: number, achievement: { description: string; points: number; type: AchievementType }) => {
        setStudents(prev => prev.map(student => {
            if (student.id === studentId) {
                const newAchievement: Achievement = { ...achievement, id: Date.now(), date: new Date().toISOString(), comments: [] };
                const updatedStudent = {
                    ...student,
                    points: student.points + achievement.points,
                    achievements: [newAchievement, ...student.achievements]
                };
                 if (selectedStudent?.id === studentId) {
                    setSelectedStudent(updatedStudent);
                }
                return updatedStudent;
            }
            return student;
        }));
    };

    const handleLogAchievementAndCloseModal = (studentId: number, achievement: { description: string; points: number; type: AchievementType }) => {
        handleLogAchievement(studentId, achievement);
        setIsLogAchievementModalOpen(false);
    };

    const handleDeleteAchievement = (studentId: number, achievementId: number) => {
        if (window.confirm("Jeni i sigurt që doni të fshini këtë arritje? Kjo do të heqë edhe pikët e fituara.")) {
            setStudents(prev => prev.map(student => {
                if (student.id === studentId) {
                    const achievementToDelete = student.achievements.find(ach => ach.id === achievementId);
                    if (!achievementToDelete) return student;

                    const updatedAchievements = student.achievements.filter(ach => ach.id !== achievementId);
                    const updatedPoints = student.points - achievementToDelete.points;

                    const updatedStudent = {
                        ...student,
                        points: updatedPoints,
                        achievements: updatedAchievements
                    };

                    if (selectedStudent?.id === studentId) {
                        setSelectedStudent(updatedStudent);
                    }

                    return updatedStudent;
                }
                return student;
            }));
        }
    };
    
    const handleAddComment = (studentId: number, achievementId: number, text: string) => {
        if (!text.trim()) return;

        const newComment: Comment = {
            id: Date.now(),
            text,
            date: new Date().toISOString()
        };

        setStudents(prevStudents => prevStudents.map(student => {
            if (student.id === studentId) {
                const updatedAchievements = student.achievements.map(ach => {
                    if (ach.id === achievementId) {
                        const existingComments = ach.comments || [];
                        return { ...ach, comments: [...existingComments, newComment] };
                    }
                    return ach;
                });
                
                const updatedStudent = { ...student, achievements: updatedAchievements };

                if (selectedStudent?.id === studentId) {
                    setSelectedStudent(updatedStudent);
                }
                return updatedStudent;
            }
            return student;
        }));
    };

    const handleDeleteComment = (studentId: number, achievementId: number, commentId: number) => {
        setStudents(prevStudents => prevStudents.map(student => {
            if (student.id === studentId) {
                const updatedAchievements = student.achievements.map(ach => {
                    if (ach.id === achievementId && ach.comments) {
                        return { ...ach, comments: ach.comments.filter(c => c.id !== commentId) };
                    }
                    return ach;
                });
                
                const updatedStudent = { ...student, achievements: updatedAchievements };
    
                if (selectedStudent?.id === studentId) {
                    setSelectedStudent(updatedStudent);
                }
                return updatedStudent;
            }
            return student;
        }));
    };

    const handleUpdateTheme = (studentId: number, color: string) => {
        setStudents(prev => prev.map(s => s.id === studentId ? { ...s, profileThemeColor: color } : s));
        if (selectedStudent?.id === studentId) {
            setSelectedStudent(prev => prev ? { ...prev, profileThemeColor: color } : null);
        }
    };

    const handleSelectStudent = (student: Student) => {
        setSelectedStudent(student);
    };

    const handleCloseProfile = () => {
        setSelectedStudent(null);
    };
    
    const sortedStudentsByPoints = useMemo(() => {
        return [...students].sort((a, b) => b.points - a.points);
    }, [students]);

    const sortedStudentsByName = useMemo(() => {
        return [...students].sort((a, b) => a.name.localeCompare(b.name));
    }, [students]);

    const userRole = loggedInUser?.role === 'admin' ? 'admin' : 'viewer';

    if (!loggedInUser) {
        return <AuthPage onLogin={handleLogin} onRegister={handleRegister} logoSrc={logoSrc} />;
    }

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
            <Sidebar
                activeView={activeView}
                onNavigate={(view) => {
                    setActiveView(view);
                    setIsSidebarOpen(false);
                }}
                onLogout={handleLogout}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                logoSrc={logoSrc}
                userRole={userRole}
            />

            <div className="flex-1 flex flex-col overflow-hidden">
                 <div className="flex items-center justify-between lg:justify-end p-4 bg-white dark:bg-gray-800 shadow-md lg:shadow-none border-b border-gray-200 dark:border-gray-700">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="lg:hidden text-gray-600 dark:text-gray-300"
                        aria-label="Hap menunë"
                    >
                        <i className="fas fa-bars text-2xl"></i>
                    </button>
                    <div className="flex items-center space-x-4">
                        {userRole === 'admin' && (
                            <button
                                onClick={() => setIsCustomizeModalOpen(true)}
                                className="h-10 w-10 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                                aria-label="Përshtat"
                                title="Përshtat Banderolën"
                            >
                                <i className="fas fa-palette"></i>
                            </button>
                        )}
                        <button
                            onClick={toggleTheme}
                            className="h-10 w-10 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            aria-label="Ndrysho temën"
                            title="Ndrysho temën"
                        >
                            {theme === 'light' ? <i className="fas fa-moon"></i> : <i className="fas fa-sun"></i>}
                        </button>
                    </div>
                </div>

                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-8">
                    <div className="max-w-7xl mx-auto">
                        {activeView === 'dashboard' && (
                            <div className="space-y-8">
                                <header className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow-md" style={headerStyle}>
                                    <div className="text-center pt-4 relative">
                                        <div className="relative inline-block">
                                            <img src={logoSrc} alt="MEDRESAPP Logo" className="h-20 w-20 sm:h-24 sm:w-24 mx-auto rounded-2xl shadow-lg dark:invert-[.85]" />
                                            {userRole === 'admin' && (
                                                <button
                                                    onClick={() => setIsCustomizeLogoModalOpen(true)}
                                                    className="absolute -bottom-2 -right-2 h-8 w-8 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-md hover:bg-blue-600 transition-colors"
                                                    aria-label="Ndrysho logon"
                                                    title="Ndrysho Logon"
                                                >
                                                    <i className="fas fa-pencil-alt text-sm"></i>
                                                </button>
                                            )}
                                        </div>
                                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400 mt-4 tracking-wider">
                                            MEDRESAPP
                                        </h1>
                                        <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">Platforma e suksesit tënd!</p>
                                    </div>
                                </header>
                                {userRole === 'admin' && (
                                    <div className="flex flex-wrap justify-center items-center gap-4">
                                        <button onClick={() => setIsAddStudentModalOpen(true)} className="flex items-center justify-center bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-2 px-5 rounded-lg shadow-md hover:scale-105 transform transition-transform duration-200">
                                            <i className="fas fa-user-plus mr-2"></i>Shto Nxënës
                                        </button>
                                        <button onClick={() => setIsLogAchievementModalOpen(true)} className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold py-2 px-5 rounded-lg shadow-md hover:scale-105 transform transition-transform duration-200">
                                            <i className="fas fa-plus-circle mr-2"></i>Regjistro Arritje
                                        </button>
                                    </div>
                                )}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                                        <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-200">
                                            <i className="fas fa-sun mr-2 text-yellow-400"></i>Nxënësi i Ditës
                                        </h2>
                                        <StudentOfTheDay students={sortedStudentsByPoints} />
                                    </div>
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                                        <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-200">
                                            <i className="fas fa-trophy mr-2 text-yellow-500"></i>Top 5 Nxënësit
                                        </h2>
                                        <div className="max-h-[30rem] overflow-y-auto pr-2 custom-scrollbar">
                                            <Leaderboard students={sortedStudentsByPoints.slice(0, 5)} />
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                                    <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-200">Lista e Nxënësve</h2>
                                    <StudentList students={sortedStudentsByName} onSelectStudent={handleSelectStudent} onDeleteStudent={handleDeleteStudent} userRole={userRole} />
                                </div>
                            </div>
                        )}
                        {activeView === 'leaderboard' && (
                             <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                                <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-200">
                                    <i className="fas fa-trophy mr-2 text-yellow-500"></i>Klasifikimi i Plotë
                                </h2>
                                <Leaderboard students={sortedStudentsByPoints} />
                            </div>
                        )}
                        {activeView === 'challenges' && (
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                                <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-200">
                                    <i className="fas fa-tasks mr-2 text-purple-500"></i>Misionet Speciale
                                </h2>
                                <Challenges students={students} onLogAchievement={handleLogAchievement} userRole={userRole} />
                            </div>
                        )}
                        {activeView === 'manageStudents' && userRole === 'admin' && (
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                                <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-200">
                                    <i className="fas fa-users-cog mr-2 text-blue-500"></i>Menaxho Nxënësit
                                </h2>
                                <ManageStudents students={students} onEdit={handleEditStudent} onDelete={handleDeleteStudent} />
                            </div>
                        )}
                    </div>
                </main>
            </div>
            
            {userRole === 'admin' && (
                <>
                    <Modal title="Shto Nxënës" isOpen={isAddStudentModalOpen} onClose={() => setIsAddStudentModalOpen(false)}>
                        <AddStudentForm onAddStudent={handleAddStudentAndCloseModal} />
                    </Modal>
                    
                    <Modal title="Regjistro Arritje" isOpen={isLogAchievementModalOpen} onClose={() => setIsLogAchievementModalOpen(false)}>
                        <LogAchievementForm students={students} onLogAchievement={handleLogAchievementAndCloseModal} />
                    </Modal>

                    <Modal title="Ndrysho Nxënësin" isOpen={isEditStudentModalOpen} onClose={() => setIsEditStudentModalOpen(false)}>
                        {studentToEdit && <EditStudentForm student={studentToEdit} onUpdate={handleUpdateStudent} onCancel={() => setIsEditStudentModalOpen(false)} />}
                    </Modal>

                    <CustomizeHeaderModal
                        isOpen={isCustomizeModalOpen}
                        onClose={() => setIsCustomizeModalOpen(false)}
                        onUpdateHeader={handleUpdateHeader}
                    />
                    <CustomizeLogoModal
                        isOpen={isCustomizeLogoModalOpen}
                        onClose={() => setIsCustomizeLogoModalOpen(false)}
                        onUpdateLogo={handleUpdateLogo}
                        currentLogo={logoSrc}
                    />
                </>
            )}

            {selectedStudent && <StudentProfile student={selectedStudent} onClose={handleCloseProfile} onUpdateTheme={handleUpdateTheme} onDeleteAchievement={handleDeleteAchievement} userRole={userRole} onAddComment={handleAddComment} onDeleteComment={handleDeleteComment} />}
        </div>
    );
};

export default App;