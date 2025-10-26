import React, { useState } from 'react';

interface CustomizeLogoModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpdateLogo: (logoBase64: string) => void;
    currentLogo: string;
}

const CustomizeLogoModal: React.FC<CustomizeLogoModalProps> = ({ isOpen, onClose, onUpdateLogo, currentLogo }) => {
    const [newLogo, setNewLogo] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                if (loadEvent.target && typeof loadEvent.target.result === 'string') {
                    setNewLogo(loadEvent.target.result);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        if (newLogo) {
            onUpdateLogo(newLogo);
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 transition-opacity duration-300 animate-fadeIn"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-md mx-4 my-8 overflow-hidden transform transition-all duration-300 animate-scaleUp" 
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b dark:border-gray-700">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Ndrysho Logon</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-full w-8 h-8 flex items-center justify-center">
                        <i className="fas fa-times text-xl"></i>
                    </button>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">Pamja e Logos</h3>
                        <div className="flex justify-center items-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                            <img src={newLogo || currentLogo} alt="Logo Preview" className="h-24 w-24 mx-auto rounded-2xl shadow-lg dark:invert-[.85]" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">Ngarko Logo të Re</h3>
                        <label htmlFor="logo-upload" className="w-full cursor-pointer bg-gray-100 dark:bg-gray-700 py-2 px-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-md flex items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">
                            <i className="fas fa-upload mr-2"></i>
                            <span>Zgjidh një foto nga pajisja jote</span>
                            <input id="logo-upload" name="logo-upload" type="file" className="sr-only" accept="image/*" onChange={handleLogoUpload} />
                        </label>
                    </div>
                    <div className="border-t dark:border-gray-700 pt-4">
                        <button
                            onClick={handleSave}
                            disabled={!newLogo}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
                        >
                            <i className="fas fa-save mr-2"></i>
                            Ruaj Logon e Re
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomizeLogoModal;