import React, { useState, useEffect } from 'react';
import { extractRecipeFromUrl } from '../services/geminiService';
import type { Recipe } from '../types';
import { XMarkIcon, LinkIcon, SparklesIcon } from './icons';

interface AddRecipeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddRecipe: (recipe: Omit<Recipe, 'id'>) => void;
}

const AddRecipeModal: React.FC<AddRecipeModalProps> = ({ isOpen, onClose, onAddRecipe }) => {
    const [url, setUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Reset state after the modal has finished closing
        if (!isOpen) {
            const timer = setTimeout(() => {
                setUrl('');
                setIsLoading(false);
                setError(null);
            }, 300); // Match transition duration
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const handleClose = () => {
        if (isLoading) return;
        onClose();
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            if (!url) throw new Error("Please enter a URL.");
            const recipeData = await extractRecipeFromUrl(url);
            onAddRecipe(recipeData);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center p-4" onClick={handleClose}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg relative transform transition-all duration-300 ease-in-out" onClick={(e) => e.stopPropagation()}>
                 <button onClick={handleClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
                    <XMarkIcon className="w-6 h-6" />
                </button>

                <div className="p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Add a New Recipe</h2>
                    <p className="text-gray-500 mb-6">Import a recipe by pasting a URL from a website.</p>
                    
                    <form onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="url-input" className="block text-sm font-medium text-gray-700 mb-1">Recipe URL</label>
                            <div className="relative">
                                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input id="url-input" type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com/best-chocolate-cookies" className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition" required/>
                            </div>
                        </div>
                        
                        {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}

                        <button type="submit" disabled={isLoading} className="mt-8 w-full flex items-center justify-center gap-2 bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-700 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed">
                            {isLoading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    <span>Scanning with AI...</span>
                                </>
                            ) : (
                                <>
                                    <SparklesIcon className="w-5 h-5" />
                                    Scan Recipe
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddRecipeModal;