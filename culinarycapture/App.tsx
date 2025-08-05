import React, { useState, useCallback, useEffect } from 'react';
import type { Recipe, Ingredient } from './types';
import Header from './components/Header';
import RecipeList from './components/RecipeList';
import AddRecipeModal from './components/AddRecipeModal';
import RecipeModal from './components/RecipeModal';
import ShoppingListModal from './components/ShoppingListModal';
import ConfirmationModal from './components/ConfirmationModal';
import SettingsModal from './components/SettingsModal';
import { SparklesIcon } from './components/icons';

type AppData = {
    recipes: Recipe[];
    shoppingList: Ingredient[];
};

const App: React.FC = () => {
    const [recipes, setRecipes] = useState<Recipe[]>(() => {
        try {
            const savedRecipes = window.localStorage.getItem('culinaryCaptureRecipes');
            return savedRecipes ? JSON.parse(savedRecipes) : [];
        } catch (error) {
            console.error("Could not load recipes from localStorage", error);
            return [];
        }
    });

    const [shoppingList, setShoppingList] = useState<Ingredient[]>(() => {
        try {
            const savedList = window.localStorage.getItem('culinaryCaptureShoppingList');
            return savedList ? JSON.parse(savedList) : [];
        } catch (error) {
            console.error("Could not load shopping list from localStorage", error);
            return [];
        }
    });

    const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [isShoppingListModalOpen, setShoppingListModalOpen] = useState(false);
    const [isSettingsModalOpen, setSettingsModalOpen] = useState(false);
    const [recipeToDeleteId, setRecipeToDeleteId] = useState<string | null>(null);
    const [pendingImportData, setPendingImportData] = useState<AppData | null>(null);

    useEffect(() => {
        try {
            window.localStorage.setItem('culinaryCaptureRecipes', JSON.stringify(recipes));
        } catch (error) {
            console.error("Could not save recipes to localStorage", error);
        }
    }, [recipes]);

    useEffect(() => {
        try {
            window.localStorage.setItem('culinaryCaptureShoppingList', JSON.stringify(shoppingList));
        } catch (error) {
            console.error("Could not save shopping list to localStorage", error);
        }
    }, [shoppingList]);

    const handleAddRecipe = (newRecipeData: Omit<Recipe, 'id'>) => {
        const newRecipe: Recipe = {
            ...newRecipeData,
            id: new Date().toISOString(),
        };
        setRecipes(prev => [newRecipe, ...prev]);
        setAddModalOpen(false);
    };
    
    const handleDeleteRecipe = (recipeId: string) => {
        const recipeToDelete = recipes.find(r => r.id === recipeId);
        if (!recipeToDelete) return;

        setRecipes(prev => prev.filter(r => r.id !== recipeId));
        setShoppingList(prev => prev.filter(i => i.recipeTitle !== recipeToDelete.title));
    };

    const handleOpenDeleteConfirmation = (recipeId: string) => {
        setRecipeToDeleteId(recipeId);
    };

    const handleConfirmDelete = () => {
        if (recipeToDeleteId) {
            handleDeleteRecipe(recipeToDeleteId);
            setRecipeToDeleteId(null);
        }
    };

    const handleSelectRecipe = (recipe: Recipe) => {
        setSelectedRecipe(recipe);
    };
    
    const handleToggleIngredient = useCallback((ingredient: Omit<Ingredient, 'id' | 'recipeTitle'>, recipe: Recipe) => {
        const ingredientId = `${recipe.id}-${ingredient.name}-${ingredient.quantity}`;
        setShoppingList(prev => {
            const exists = prev.some(item => item.id === ingredientId);
            if (exists) {
                return prev.filter(item => item.id !== ingredientId);
            } else {
                return [...prev, { ...ingredient, id: ingredientId, recipeTitle: recipe.title }];
            }
        });
    }, []);

    const handleClearShoppingList = () => {
        setShoppingList([]);
    };
    
    const handleExportData = () => {
        const data: AppData = { recipes, shoppingList };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `culinarycapture_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImportData = (file: File) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target?.result as string) as AppData;
                if (data.recipes && data.shoppingList) {
                    setPendingImportData(data);
                    setSettingsModalOpen(false); // Close settings to show confirmation
                } else {
                    alert('Invalid backup file format.');
                }
            } catch (error) {
                alert('Could not parse the backup file. Please make sure it is a valid JSON file.');
            }
        };
        reader.readAsText(file);
    };

    const handleConfirmImport = () => {
        if (pendingImportData) {
            setRecipes(pendingImportData.recipes);
            setShoppingList(pendingImportData.shoppingList);
            setPendingImportData(null);
        }
    };

    const recipeToDelete = recipes.find(r => r.id === recipeToDeleteId);
    
    const groupedRecipes = recipes.reduce((acc, recipe) => {
        const category = recipe.category || 'Uncategorized';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(recipe);
        return acc;
    }, {} as Record<string, Recipe[]>);

    return (
        <div className="min-h-screen bg-[#F8F5F2] font-sans text-gray-800">
            <Header
                onAddRecipe={() => setAddModalOpen(true)}
                onShowShoppingList={() => setShoppingListModalOpen(true)}
                onShowSettings={() => setSettingsModalOpen(true)}
                shoppingListCount={shoppingList.length}
            />
            <main className="container mx-auto p-4 sm:p-6 lg:p-8">
                {recipes.length > 0 ? (
                    <RecipeList
                        groupedRecipes={groupedRecipes}
                        onSelectRecipe={handleSelectRecipe}
                        onDeleteRecipe={handleOpenDeleteConfirmation}
                    />
                ) : (
                    <div className="text-center py-20 px-6 bg-white/60 rounded-2xl shadow-sm border border-gray-200/80">
                         <SparklesIcon className="w-16 h-16 mx-auto text-emerald-500" />
                        <h2 className="mt-4 text-2xl font-bold text-gray-700">Welcome to CulinaryCapture</h2>
                        <p className="mt-2 text-gray-500 max-w-md mx-auto">
                            Your saved recipes will appear here. Click the "Add Recipe" button to start collecting your favorites from around the web!
                        </p>
                    </div>
                )}
            </main>

            <AddRecipeModal
                isOpen={isAddModalOpen}
                onClose={() => setAddModalOpen(false)}
                onAddRecipe={handleAddRecipe}
            />

            <SettingsModal
                isOpen={isSettingsModalOpen}
                onClose={() => setSettingsModalOpen(false)}
                onExport={handleExportData}
                onImport={handleImportData}
            />

            {selectedRecipe && (
                <RecipeModal
                    isOpen={!!selectedRecipe}
                    onClose={() => setSelectedRecipe(null)}
                    recipe={selectedRecipe}
                    shoppingList={shoppingList}
                    onToggleIngredient={(ing) => handleToggleIngredient(ing, selectedRecipe)}
                />
            )}

            <ShoppingListModal
                isOpen={isShoppingListModalOpen}
                onClose={() => setShoppingListModalOpen(false)}
                shoppingList={shoppingList}
                onClear={handleClearShoppingList}
            />

            {recipeToDelete && (
                <ConfirmationModal
                    isOpen={!!recipeToDeleteId}
                    onClose={() => setRecipeToDeleteId(null)}
                    onConfirm={handleConfirmDelete}
                    title="Delete Recipe"
                    message={
                        <>
                            Are you sure you want to permanently delete <strong>{recipeToDelete.title}</strong>? This action cannot be undone.
                        </>
                    }
                    confirmButtonText="Delete"
                />
            )}
            
            {pendingImportData && (
                 <ConfirmationModal
                    isOpen={!!pendingImportData}
                    onClose={() => setPendingImportData(null)}
                    onConfirm={handleConfirmImport}
                    title="Import Data"
                    message="Are you sure you want to import data? This will overwrite all your current recipes and shopping list. This action cannot be undone."
                    confirmButtonText="Import"
                />
            )}
        </div>
    );
};

export default App;