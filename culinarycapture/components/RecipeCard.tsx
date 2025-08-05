import React from 'react';
import type { Recipe } from '../types';
import { TrashIcon } from './icons';

interface RecipeCardProps {
    recipe: Recipe;
    onSelectRecipe: (recipe: Recipe) => void;
    onDeleteRecipe: (recipeId: string) => void;
    style?: React.CSSProperties;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelectRecipe, onDeleteRecipe, style }) => {

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        onDeleteRecipe(recipe.id);
    };

    return (
        <div
            style={style}
            onClick={() => onSelectRecipe(recipe)}
            className="group relative bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer transform hover:-translate-y-1 transition-all duration-300 ease-in-out hover:shadow-xl animate-fade-in-up"
        >
            {recipe.imageUrl && (
                <div className="relative">
                    <img className="w-full h-48 object-cover" src={recipe.imageUrl} alt={recipe.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
            )}
            
            <button
                onClick={handleDelete}
                className={`absolute top-3 right-3 p-2 rounded-full transition-colors focus:outline-none ${
                    recipe.imageUrl
                        ? 'bg-black/40 text-white backdrop-blur-sm hover:bg-red-500'
                        : 'bg-gray-100 text-gray-600 hover:bg-red-500 hover:text-white'
                }`}
                aria-label="Delete recipe"
            >
                <TrashIcon className="w-5 h-5" />
            </button>
            
            <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">{recipe.category}</p>
                <h3 className="text-lg font-bold text-gray-800 truncate group-hover:text-emerald-600 transition-colors">{recipe.title}</h3>
                <p className="text-sm text-gray-500 mt-2 h-10 overflow-hidden text-ellipsis">
                    {recipe.description}
                </p>
                <div className="mt-4 flex justify-between text-xs text-gray-500">
                   <span><span className="font-semibold">Prep:</span> {recipe.prepTime}</span>
                   <span><span className="font-semibold">Cook:</span> {recipe.cookTime}</span>
                   <span><span className="font-semibold">Serves:</span> {recipe.servings}</span>
                </div>
            </div>
             <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.5s ease-out forwards;
                    opacity: 0;
                }
            `}</style>
        </div>
    );
};

export default RecipeCard;