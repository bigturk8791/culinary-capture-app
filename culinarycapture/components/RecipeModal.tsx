import React from 'react';
import type { Recipe, Ingredient } from '../types';
import { XMarkIcon, PrinterIcon, ArrowDownTrayIcon, ShareIcon } from './icons';

interface RecipeModalProps {
    isOpen: boolean;
    onClose: () => void;
    recipe: Recipe;
    shoppingList: Ingredient[];
    onToggleIngredient: (ingredient: Omit<Ingredient, 'id' | 'recipeTitle'>) => void;
}

const generateRecipeText = (recipe: Recipe): string => {
    let content = `Title: ${recipe.title}\n`;
    content += `Category: ${recipe.category}\n\n`;
    content += `Description: ${recipe.description}\n\n`;
    content += `Prep Time: ${recipe.prepTime}\n`;
    content += `Cook Time: ${recipe.cookTime}\n`;
    content += `Servings: ${recipe.servings}\n\n`;
    content += `Ingredients:\n`;
    recipe.ingredients.forEach(ing => {
        content += `- ${ing.quantity} ${ing.unit} ${ing.name}\n`;
    });
    content += `\nInstructions:\n`;
    recipe.instructions.forEach((step, i) => {
        content += `${i + 1}. ${step}\n`;
    });
    return content;
};

const RecipeModal: React.FC<RecipeModalProps> = ({ isOpen, onClose, recipe, shoppingList, onToggleIngredient }) => {
    
    const handlePrint = () => {
        window.print();
    };

    const handleDownload = () => {
        const content = generateRecipeText(recipe);
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${recipe.title.replace(/\s+/g, '_').toLowerCase()}.txt`;
        document.body.appendChild(a);
a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleShare = async () => {
        const content = generateRecipeText(recipe);
        if (navigator.share) {
            try {
                await navigator.share({
                    title: recipe.title,
                    text: content,
                });
            } catch (error: any) {
                // Ignore AbortError which is thrown when the user cancels the share dialog.
                if (error.name !== 'AbortError') {
                    console.error('Error sharing recipe:', error);
                }
            }
        }
    };
    
    const isShareSupported = typeof navigator.share === 'function';

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-start p-4 print:bg-white" onClick={onClose}>
            <div id="printable-recipe" className="bg-[#F8F5F2] rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] relative transform transition-all duration-300 ease-in-out print:shadow-none print:rounded-none print:max-h-full" onClick={(e) => e.stopPropagation()}>
                <div className="overflow-y-auto max-h-[90vh] rounded-2xl print:max-h-full print:overflow-visible">
                    <button onClick={onClose} className="sticky top-4 right-4 float-right text-gray-500 bg-white/50 backdrop-blur-sm rounded-full p-1.5 hover:bg-white transition-colors z-50 mr-4 mt-4 print:hidden">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                    {recipe.imageUrl && (
                        <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-64 object-cover print:h-96" />
                    )}
                    
                    <div className="p-6 sm:p-10">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 mb-1">{recipe.category}</p>
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">{recipe.title}</h2>
                                <p className="mt-2 text-gray-600 max-w-2xl">{recipe.description}</p>
                            </div>
                            <div className="flex space-x-2 mt-4 sm:mt-0 flex-shrink-0 print:hidden">
                                <button onClick={handlePrint} className="flex items-center gap-2 text-sm bg-gray-200 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-300 transition"><PrinterIcon className="w-5 h-5"/> Print</button>
                                <button onClick={handleDownload} className="flex items-center gap-2 text-sm bg-gray-200 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-300 transition"><ArrowDownTrayIcon className="w-5 h-5"/> Download</button>
                                {isShareSupported && (
                                    <button onClick={handleShare} className="flex items-center gap-2 text-sm bg-gray-200 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-300 transition"><ShareIcon className="w-5 h-5"/> Share</button>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4 text-center my-8 p-4 bg-white/70 rounded-xl border border-gray-200/80 print:bg-gray-50 print:border">
                            <div className="flex-1"><div className="text-sm text-gray-500">Prep Time</div><div className="font-bold">{recipe.prepTime}</div></div>
                            <div className="flex-1"><div className="text-sm text-gray-500">Cook Time</div><div className="font-bold">{recipe.cookTime}</div></div>
                            <div className="flex-1"><div className="text-sm text-gray-500">Servings</div><div className="font-bold">{recipe.servings}</div></div>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 print:grid-cols-2">
                            <div className="lg:col-span-1">
                                <h3 className="text-xl font-bold mb-4">Ingredients</h3>
                                <ul className="space-y-3">
                                    {recipe.ingredients.map((ing, i) => {
                                        const ingredientId = `${recipe.id}-${ing.name}-${ing.quantity}`;
                                        const isChecked = shoppingList.some(item => item.id === ingredientId);
                                        return (
                                            <li key={i} className="flex items-center">
                                                <input type="checkbox" id={`ing-${i}`} checked={isChecked} onChange={() => onToggleIngredient(ing)} className="h-5 w-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 transition print:hidden"/>
                                                <label htmlFor={`ing-${i}`} className={`ml-3 text-gray-700 cursor-pointer print:ml-0 ${isChecked ? 'line-through text-gray-400' : ''}`}>
                                                    <span className="font-medium">{`${ing.quantity} ${ing.unit}`}</span> {ing.name}
                                                </label>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                            <div className="lg:col-span-2 print:col-span-1">
                                <h3 className="text-xl font-bold mb-4">Instructions</h3>
                                <ol className="space-y-4">
                                    {recipe.instructions.map((step, i) => (
                                        <li key={i} className="flex">
                                            <span className="flex items-center justify-center h-8 w-8 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm flex-shrink-0 mr-4">{i + 1}</span>
                                            <p className="text-gray-700 self-center">{step}</p>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                @media print {
                    body > *:not(#printable-recipe) {
                      display: none;
                    }
                    body {
                      background-color: white;
                    }
                    #printable-recipe {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        height: auto;
                        margin: 0;
                        padding: 0;
                        box-shadow: none;
                        border: none;
                        overflow: visible;
                    }
                }
            `}</style>
        </div>
    );
};

export default RecipeModal;