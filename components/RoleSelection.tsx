import React, { useState } from 'react';
import type { Role } from '../types';

interface AuthProps {
    onLogin: (email: string) => boolean;
    onRegister: (email: string, role: Role) => boolean;
    logoSrc: string;
}

const AuthPage: React.FC<AuthProps> = ({ onLogin, onRegister, logoSrc }) => {
    const [isLoginView, setIsLoginView] = useState(true);
    
    // Login State
    const [loginEmail, setLoginEmail] = useState('');
    const [loginError, setLoginError] = useState('');

    // Register State
    const [regEmail, setRegEmail] = useState('');
    const [regRole, setRegRole] = useState<Role>('parent');
    const [regError, setRegError] = useState('');

    const handleLoginSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoginError('');
        const success = onLogin(loginEmail);
        if (!success) {
            setLoginError('Emaili nuk u gjet. Ju lutem regjistrohuni.');
        }
    };

    const handleRegisterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setRegError('');
        const success = onRegister(regEmail, regRole);
        if(!success) {
            setRegError('Regjistrimi dështoi. Një admin tashmë ekziston ose emaili është i zënë.');
        }
    };
    
    const viewContainerClasses = "w-full max-w-md p-8 space-y-6 bg-white dark:bg-gray-800 rounded-lg shadow-xl";
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500";
    const buttonClasses = "w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800";
    const errorClasses = "text-red-500 text-sm text-center";

    const loginView = (
        <div className={viewContainerClasses}>
            <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white">Hyr në Llogari</h2>
            <form className="space-y-4" onSubmit={handleLoginSubmit}>
                <div>
                    <label htmlFor="login-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                    <input id="login-email" type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} className={inputClasses} required />
                </div>
                {loginError && <p className={errorClasses}>{loginError}</p>}
                <button type="submit" className={`${buttonClasses} bg-blue-600 hover:bg-blue-700 focus:ring-blue-500`}>Hyr</button>
            </form>
            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Nuk keni llogari?{' '}
                <button onClick={() => setIsLoginView(false)} className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
                    Regjistrohu
                </button>
            </p>
        </div>
    );

    const registerView = (
        <div className={viewContainerClasses}>
             <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white">Krijo Llogari</h2>
             <form className="space-y-4" onSubmit={handleRegisterSubmit}>
                <div>
                    <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                    <input id="reg-email" type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} className={inputClasses} required />
                </div>
                <div>
                    <label htmlFor="reg-role" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Unë jam</label>
                    <select id="reg-role" value={regRole} onChange={e => setRegRole(e.target.value as Role)} className={inputClasses}>
                        <option value="parent">Prind</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                {regError && <p className={errorClasses}>{regError}</p>}
                <button type="submit" className={`${buttonClasses} bg-green-600 hover:bg-green-700 focus:ring-green-500`}>Regjistrohu</button>
             </form>
             <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Keni llogari?{' '}
                <button onClick={() => setIsLoginView(true)} className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
                    Hyr
                </button>
            </p>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col justify-center items-center p-4">
             <div className="text-center mb-8">
                <img src={logoSrc} alt="MEDRESAPP Logo" className="h-20 w-20 mx-auto mb-4 rounded-2xl shadow-lg dark:invert-[.85]" />
                <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400 tracking-wider">
                    Mirësevini te MEDRESAPP!
                </h1>
                <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">Platforma e menaxhimit të suksesit.</p>
            </div>
            {isLoginView ? loginView : registerView}
        </div>
    );
};

export default AuthPage;