import React from 'react';
import type { Recipe } from '../types';
import RecipeCard from './RecipeCard';

interface RecipeListProps {
    groupedRecipes: Record<string, Recipe[]>;
    onSelectRecipe: (recipe: Recipe) => void;
    onDeleteRecipe: (recipeId: string) => void;
}

const RecipeList: React.FC<RecipeListProps> = ({ groupedRecipes, onSelectRecipe, onDeleteRecipe }) => {
    const sortedCategories = Object.keys(groupedRecipes).sort();
    let cardIndex = 0;
    
    return (
        <div className="space-y-12">
            {sortedCategories.map(category => (
                <section key={category}>
                    <h2 className="text-2xl font-bold text-gray-700 mb-4 capitalize">{category}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {groupedRecipes[category].map(recipe => (
                            <RecipeCard 
                                key={recipe.id} 
                                recipe={recipe} 
                                onSelectRecipe={onSelectRecipe} 
                                onDeleteRecipe={onDeleteRecipe}
                                style={{ animationDelay: `${cardIndex++ * 50}ms`}}
                            />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};

export default RecipeList;