import React, { useState } from 'react';

interface AddStudentFormProps {
    onAddStudent: (name: string, avatar: string) => void;
}

const AddStudentForm: React.FC<AddStudentFormProps> = ({ onAddStudent }) => {
    const [name, setName] = useState('');
    const [avatar, setAvatar] = useState<string | null>(null);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                if (loadEvent.target && typeof loadEvent.target.result === 'string') {
                    setAvatar(loadEvent.target.result);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onAddStudent(name.trim(), avatar || '');
            setName('');
            setAvatar(null);
            // Reset file input if possible
            const fileInput = document.getElementById('file-upload') as HTMLInputElement;
            if (fileInput) fileInput.value = '';
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Emri i Nxënësit
                </label>
                <input
                    type="text"
                    id="studentName"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Fut emrin e plotë"
                    className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Avatar
                </label>
                <div className="mt-2 flex items-center space-x-4">
                    <span className="inline-block h-14 w-14 rounded-full overflow-hidden bg-gray-100 dark:bg-gray-600 ring-2 ring-white dark:ring-gray-700">
                         {avatar ? (
                            <img className="h-full w-full object-cover" src={avatar} alt="Avatar Preview" />
                        ) : (
                            <svg className="h-full w-full text-gray-300 dark:text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        )}
                    </span>
                     <label htmlFor="file-upload" className="cursor-pointer bg-white dark:bg-gray-700 py-2 px-3 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-50 dark:focus-within:ring-offset-gray-800 focus-within:ring-blue-500">
                        <span>Ngarko një foto</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleAvatarChange} />
                    </label>
                </div>
            </div>
            <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity duration-200 shadow-md"
            >
                <i className="fas fa-user-plus mr-2"></i>Shto Nxënësin
            </button>
        </form>
    );
};

export default AddStudentForm;