import React from 'react';
import type { Ingredient } from '../types';
import { XMarkIcon, TrashIcon } from './icons';

interface ShoppingListModalProps {
    isOpen: boolean;
    onClose: () => void;
    shoppingList: Ingredient[];
    onClear: () => void;
}

const ShoppingListModal: React.FC<ShoppingListModalProps> = ({ isOpen, onClose, shoppingList, onClear }) => {
    
    // Group ingredients by recipe
    const groupedList = shoppingList.reduce((acc, ingredient) => {
        (acc[ingredient.recipeTitle] = acc[ingredient.recipeTitle] || []).push(ingredient);
        return acc;
    }, {} as Record<string, Ingredient[]>);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative transform transition-all duration-300 ease-in-out" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
                    <XMarkIcon className="w-6 h-6" />
                </button>
                <div className="p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Shopping List</h2>

                    {shoppingList.length > 0 ? (
                        <>
                        <div className="max-h-96 overflow-y-auto pr-4 -mr-4 space-y-4">
                            {Object.entries(groupedList).map(([recipeTitle, ingredients]) => (
                                <div key={recipeTitle}>
                                    <h3 className="font-bold text-emerald-600 text-sm uppercase tracking-wide">{recipeTitle}</h3>
                                    <ul className="mt-2 space-y-2 list-disc list-inside text-gray-700">
                                        {(ingredients as Ingredient[]).map(ing => (
                                            <li key={ing.id}>
                                                <span className="font-medium">{`${ing.quantity} ${ing.unit}`}</span> {ing.name}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                         <button onClick={onClear} className="mt-8 w-full flex items-center justify-center gap-2 bg-red-100 text-red-600 font-bold py-3 px-4 rounded-lg hover:bg-red-200 transition-all duration-300">
                            <TrashIcon className="w-5 h-5"/>
                            Clear List
                        </button>
                        </>
                    ) : (
                        <p className="text-gray-500 text-center py-10">
                            Your shopping list is empty. Select ingredients from a recipe to add them here.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ShoppingListModal;