import React from 'react';
import { PlusIcon, ShoppingCartIcon, Cog6ToothIcon } from './icons';

interface HeaderProps {
    onAddRecipe: () => void;
    onShowShoppingList: () => void;
    onShowSettings: () => void;
    shoppingListCount: number;
}

const Logo: React.FC<{className?: string}> = ({ className }) => (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CulinaryCapture Logo" className={className}>
        <title>CulinaryCapture Logo - Plated Perfection</title>
        {/* Plate */}
        <circle cx="50" cy="50" r="48" fill="#fff" stroke="#e2e8f0" strokeWidth="2"/>
        <circle cx="50" cy="50" r="40" fill="#f7fafc"/>
        
        {/* Camera Shutter Icon */}
        <g fill="#4a5568">
            <path d="M50,35 A15,15 0 0,1 65,50 L50,50 Z" />
            <path d="M65,50 A15,15 0 0,1 50,65 L50,50 Z" transform="rotate(60 50 50)" />
            <path d="M50,65 A15,15 0 0,1 35,50 L50,50 Z" transform="rotate(120 50 50)" />
            <path d="M35,50 A15,15 0 0,1 50,35 L50,50 Z" transform="rotate(180 50 50)" />
            <path d="M50,35 A15,15 0 0,1 65,50 L50,50 Z" transform="rotate(240 50 50)" />
            <path d="M65,50 A15,15 0 0,1 50,65 L50,50 Z" transform="rotate(300 50 50)" />
        </g>
        <circle cx="50" cy="50" r="5" fill="#2d3748"/>
    </svg>
);


const Header: React.FC<HeaderProps> = ({ onAddRecipe, onShowShoppingList, onShowSettings, shoppingListCount }) => {
    return (
        <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-20 shadow-sm border-b border-gray-200/80">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center space-x-3">
                         <Logo className="h-10 w-10"/>
                        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
                            <span className="text-emerald-600">Culinary</span>Capture
                        </h1>
                    </div>
                    <div className="flex items-center space-x-2 sm:space-x-4">
                         <button
                            onClick={onShowSettings}
                            className="p-2 text-gray-600 rounded-full hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                            aria-label="Settings"
                        >
                            <Cog6ToothIcon className="w-6 h-6" />
                        </button>
                        <button
                            onClick={onShowShoppingList}
                            className="relative flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                        >
                            <ShoppingCartIcon className="w-5 h-5" />
                            <span className="hidden sm:inline ml-2">Shopping List</span>
                            {shoppingListCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#E57373] text-xs font-bold text-white">
                                    {shoppingListCount}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={onAddRecipe}
                            className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-emerald-600 rounded-full hover:bg-emerald-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                        >
                            <PlusIcon className="w-5 h-5" />
                            <span className="hidden sm:inline ml-2">Add Recipe</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;