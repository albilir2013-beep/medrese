import React from 'react';

interface CustomizeHeaderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpdateHeader: (style: { image?: string; color?: string } | null) => void;
}

const colorPalette = [
    '#3b82f6', // blue-500
    '#10b981', // emerald-500
    '#8b5cf6', // violet-500
    '#ef4444', // red-500
    '#f97316', // orange-500
    '#ec4899', // pink-500
    '#64748b', // slate-500
    '#222'    // dark gray
];

const CustomizeHeaderModal: React.FC<CustomizeHeaderModalProps> = ({ isOpen, onClose, onUpdateHeader }) => {
    if (!isOpen) return null;

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                if (loadEvent.target && typeof loadEvent.target.result === 'string') {
                    onUpdateHeader({ image: loadEvent.target.result });
                }
            };
            reader.readAsDataURL(file);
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
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Përshtat Banderolën</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-full w-8 h-8 flex items-center justify-center">
                        <i className="fas fa-times text-xl"></i>
                    </button>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">Ngarko Foto</h3>
                        <label htmlFor="banner-upload" className="w-full cursor-pointer bg-gray-100 dark:bg-gray-700 py-2 px-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-md flex items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">
                            <i className="fas fa-upload mr-2"></i>
                            <span>Zgjidh një foto</span>
                            <input id="banner-upload" name="banner-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageUpload} />
                        </label>
                    </div>
                     <div>
                        <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">Ose Zgjidh Ngjyrë</h3>
                        <div className="grid grid-cols-4 gap-3">
                            {colorPalette.map(color => (
                                <button
                                    key={color}
                                    onClick={() => onUpdateHeader({ color })}
                                    className="w-full h-12 rounded-md transition-transform transform hover:scale-110"
                                    style={{ backgroundColor: color }}
                                    aria-label={`Zgjidh ngjyrën ${color}`}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="border-t dark:border-gray-700 pt-4">
                        <button
                            onClick={() => onUpdateHeader(null)}
                            className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                        >
                            <i className="fas fa-undo mr-2"></i>
                            Rivendos
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomizeHeaderModal;
