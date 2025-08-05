import React, { useRef } from 'react';
import { XMarkIcon, ArrowDownTrayIcon, ArrowUpTrayIcon } from './icons';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onExport: () => void;
    onImport: (file: File) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onExport, onImport }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImport(file);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative transform transition-all duration-300 ease-in-out" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
                    <XMarkIcon className="w-6 h-6" />
                </button>
                <div className="p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Settings</h2>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-700">Storage</h3>
                            <div className="mt-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
                               <p className="font-semibold">On this Device</p>
                               <p className="text-sm text-gray-500">Your recipes are saved directly in this browser.</p>
                            </div>
                             <div className="mt-2 p-4 bg-gray-100 rounded-lg border border-gray-200 opacity-60 cursor-not-allowed">
                               <p className="font-semibold text-gray-600">Cloud Sync</p>
                               <p className="text-sm text-gray-500">Automatically sync across all your devices. <span className="font-bold text-emerald-700">Coming soon!</span></p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-700">Data Management</h3>
                             <p className="text-sm text-gray-500 mb-4">Save your recipes to a file or restore from a backup. Perfect for moving to a new device!</p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={onExport}
                                    className="w-full flex items-center justify-center gap-2 bg-blue-100 text-blue-700 font-bold py-3 px-4 rounded-lg hover:bg-blue-200 transition-all"
                                >
                                    <ArrowDownTrayIcon className="w-5 h-5" />
                                    Export My Data
                                </button>
                                <button
                                    onClick={handleImportClick}
                                    className="w-full flex items-center justify-center gap-2 bg-green-100 text-green-700 font-bold py-3 px-4 rounded-lg hover:bg-green-200 transition-all"
                                >
                                    <ArrowUpTrayIcon className="w-5 h-5" />
                                    Import from File
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    className="hidden"
                                    accept="application/json"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;