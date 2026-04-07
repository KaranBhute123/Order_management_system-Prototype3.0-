import React, { useState } from 'react';
import { ChefHat, Sparkles, Globe, Send, Heart, Clock, Flame, Leaf, Plus, Zap } from 'lucide-react';

interface Recipe {
  id: string;
  name: string;
  cuisine: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: string[];
  instructions: string[];
  calories: number;
  cost: number;
  demand: number;
  profitMargin: number;
  tags: string[];
  rating: number;
}

const AIChefGenerator: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([
    {
      id: 'REC-001',
      name: 'Paneer Tikka Masala',
      cuisine: 'Indian',
      prepTime: 20,
      cookTime: 25,
      servings: 2,
      difficulty: 'Medium',
      ingredients: ['Paneer', 'Onion', 'Tomato', 'Ginger', 'Garlic', 'Cream', 'Spices'],
      instructions: [
        'Marinate paneer in yogurt',
        'Grill paneer pieces',
        'Prepare tomato-cream sauce',
        'Mix grilled paneer with sauce',
      ],
      calories: 380,
      cost: 120,
      demand: 95,
      profitMargin: 60,
      tags: ['vegetarian', 'creamy', 'popular', 'spicy'],
      rating: 4.8,
    },
    {
      id: 'REC-002',
      name: 'Thai Green Curry',
      cuisine: 'Thai',
      prepTime: 15,
      cookTime: 20,
      servings: 3,
      difficulty: 'Medium',
      ingredients: ['Chicken', 'Green Chili', 'Coconut Milk', 'Thai Basil', 'Lime', 'Fish Sauce'],
      instructions: [
        'Prepare curry paste',
        'Heat oil and add paste',
        'Add chicken and cook',
        'Add coconut milk and simmer',
        'Finish with fresh herbs',
      ],
      calories: 420,
      cost: 180,
      demand: 75,
      profitMargin: 55,
      tags: ['spicy', 'aromatic', 'exotic', 'quick'],
      rating: 4.6,
    },
    {
      id: 'REC-003',
      name: 'Margherita Pizza',
      cuisine: 'Italian',
      prepTime: 10,
      cookTime: 15,
      servings: 1,
      difficulty: 'Easy',
      ingredients: ['Pizza Base', 'Tomato Sauce', 'Mozzarella', 'Basil', 'Olive Oil'],
      instructions: [
        'Spread tomato sauce on pizza base',
        'Add mozzarella cheese',
        'Bake at 220°C for 12-15 minutes',
        'Top with fresh basil',
        'Drizzle olive oil',
      ],
      calories: 280,
      cost: 60,
      demand: 88,
      profitMargin: 70,
      tags: ['vegetarian', 'light', 'classic', 'baked'],
      rating: 4.7,
    },
    {
      id: 'REC-004',
      name: 'Garlic Honey Salmon',
      cuisine: 'Asian',
      prepTime: 15,
      cookTime: 20,
      servings: 1,
      difficulty: 'Medium',
      ingredients: ['Salmon', 'Garlic', 'Honey', 'Soy Sauce', 'Ginger', 'Lime'],
      instructions: [
        'Prepare marinade',
        'Marinate salmon for 10 min',
        'Pan sear salmon',
        'Glaze with honey-garlic sauce',
        'Finish with lemon and herbs',
      ],
      calories: 520,
      cost: 280,
      demand: 65,
      profitMargin: 50,
      tags: ['premium', 'healthy', 'protein-rich', 'elegant'],
      rating: 4.9,
    },
    {
      id: 'REC-005',
      name: 'Buddha Bowl',
      cuisine: 'Vegan',
      prepTime: 20,
      cookTime: 0,
      servings: 1,
      difficulty: 'Easy',
      ingredients: ['Quinoa', 'Chickpeas', 'Avocado', 'Kale', 'Carrot', 'Tahini Dressing'],
      instructions: [
        'Arrange quinoa in bowl',
        'Add roasted chickpeas',
        'Add fresh vegetables',
        'Top with avocado',
        'Drizzle tahini dressing',
      ],
      calories: 420,
      cost: 100,
      demand: 55,
      profitMargin: 65,
      tags: ['vegan', 'healthy', 'colorful', 'nutritious'],
      rating: 4.5,
    },
  ]);

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(recipes[0]);
  const [filterCuisine, setFilterCuisine] = useState('All');
  const [sortBy, setSortBy] = useState<'demand' | 'profit' | 'rating'>('demand');
  const [showGenerator, setShowGenerator] = useState(false);

  const cuisines = ['All', ...new Set(recipes.map((r) => r.cuisine))];

  const filteredRecipes =
    filterCuisine === 'All'
      ? recipes
      : recipes.filter((r) => r.cuisine === filterCuisine);

  const sortedRecipes = [...filteredRecipes].sort((a, b) => {
    if (sortBy === 'demand') return b.demand - a.demand;
    if (sortBy === 'profit') return b.profitMargin - a.profitMargin;
    return b.rating - a.rating;
  });

  const topRecipe = sortedRecipes[0];
  const avgRating =
    sortedRecipes.reduce((sum, r) => sum + r.rating, 0) / sortedRecipes.length;

  const generateNewRecipe = () => {
    const newRecipe: Recipe = {
      id: `REC-${recipes.length + 1}`,
      name: 'AI Generated Recipe',
      cuisine: 'Fusion',
      prepTime: 25,
      cookTime: 30,
      servings: 2,
      difficulty: 'Medium',
      ingredients: ['Ingredient 1', 'Ingredient 2', 'Ingredient 3', 'Ingredient 4'],
      instructions: ['Step 1', 'Step 2', 'Step 3', 'Step 4'],
      calories: 350,
      cost: 150,
      demand: 70,
      profitMargin: 65,
      tags: ['new', 'ai-generated', 'experimental'],
      rating: 4.5,
    };
    setRecipes([...recipes, newRecipe]);
    alert('✅ New recipe generated! "AI Generated Recipe" has been added to your menu.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <ChefHat className="w-10 h-10 text-orange-600" />
            AI Chef Generator
          </h1>
          <p className="text-slate-600 mt-2">Intelligent recipe creation & menu optimization powered by AI</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <p className="text-slate-600 text-sm">Total Recipes</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">{recipes.length}</p>
            <p className="text-xs text-slate-600 mt-2">In your menu</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-slate-600 text-sm">Top Recipe</p>
            <p className="text-lg font-bold text-red-600 mt-2 truncate">{topRecipe?.name}</p>
            <p className="text-xs text-slate-600 mt-2">{topRecipe?.demand}% demand</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <p className="text-slate-600 text-sm">Avg Rating</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">{avgRating.toFixed(1)}</p>
            <p className="text-xs text-slate-600 mt-2">⭐ Customer rating</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-pink-500">
            <p className="text-slate-600 text-sm">Cuisines</p>
            <p className="text-3xl font-bold text-pink-600 mt-2">{cuisines.length - 1}</p>
            <p className="text-xs text-slate-600 mt-2">Variety in menu</p>
          </div>
        </div>

        {/* Filters & Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Cuisine</label>
              <select
                value={filterCuisine}
                onChange={(e) => setFilterCuisine(e.target.value)}
                className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {cuisines.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="demand">📊 Demand</option>
                <option value="profit">💰 Profit Margin</option>
                <option value="rating">⭐ Rating</option>
              </select>
            </div>

            <button
              onClick={() => setShowGenerator(!showGenerator)}
              className="ml-auto bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-6 py-2 rounded-lg font-medium transition flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Generate Recipe with AI
            </button>
          </div>
        </div>

        {/* AI Generator Panel */}
        {showGenerator && (
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600" />
              AI Recipe Generator
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <input
                type="text"
                placeholder="Enter available ingredients..."
                className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                placeholder="Enter cuisine preference..."
                className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                placeholder="Budget per serve (₹)..."
                className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <button
              onClick={generateNewRecipe}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Generate Recipe
            </button>
          </div>
        )}

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recipe List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Menu Items
            </h2>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {sortedRecipes.map((recipe) => (
                <button
                  key={recipe.id}
                  onClick={() => setSelectedRecipe(recipe)}
                  className={`w-full p-3 rounded-lg border-2 text-left transition ${
                    selectedRecipe?.id === recipe.id
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">{recipe.name}</p>
                      <p className="text-xs text-slate-600">{recipe.cuisine}</p>
                    </div>
                    <span className="text-sm font-bold text-orange-600">{recipe.rating}⭐</span>
                  </div>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="text-slate-600">📊 {recipe.demand}%</span>
                    <span className="text-green-600 font-semibold">{recipe.profitMargin}% profit</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Recipe Detail */}
          {selectedRecipe && (
            <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-8">
              {/* Recipe Header */}
              <div className="mb-8 pb-6 border-b">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">{selectedRecipe.name}</h2>
                    <p className="text-slate-600 mt-2 flex items-center gap-2">
                      <Globe className="w-4 h-4" /> {selectedRecipe.cuisine}
                    </p>
                  </div>
                  <div className="bg-yellow-100 rounded-lg p-3">
                    <p className="text-3xl font-bold text-yellow-600">{selectedRecipe.rating}</p>
                    <p className="text-xs text-slate-600">Rating</p>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-4 gap-4 bg-slate-50 rounded-lg p-4">
                  <div>
                    <p className="text-xs text-slate-600">Prep Time</p>
                    <p className="font-bold text-orange-600 flex items-center gap-1 mt-1">
                      <Clock className="w-4 h-4" /> {selectedRecipe.prepTime}m
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Difficulty</p>
                    <p className="font-bold text-red-600 mt-1">{selectedRecipe.difficulty}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Cost/Serve</p>
                    <p className="font-bold text-blue-600 mt-1">₹{selectedRecipe.cost}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Profit Margin</p>
                    <p className="font-bold text-green-600 mt-1">{selectedRecipe.profitMargin}%</p>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-slate-700 mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRecipe.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ingredients */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-green-600" />
                  Ingredients
                </h3>
                <ul className="space-y-2">
                  {selectedRecipe.ingredients.map((ingredient, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-700">
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Instructions */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-600" />
                  Instructions
                </h3>
                <ol className="space-y-2">
                  {selectedRecipe.instructions.map((instruction, idx) => (
                    <li key={idx} className="flex gap-3 text-slate-700">
                      <span className="font-bold text-orange-600 flex-shrink-0">{idx + 1}.</span>
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-6 border-t">
                <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <Plus className="w-5 h-5" />
                  Add to Menu
                </button>
                <button className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5" />
                  Mark as Favorite
                </button>
                <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" />
                  Share with Team
                </button>
              </div>
            </div>
          )}
        </div>

        {/* AI Chef Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <Sparkles className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">AI Recipe Generation</h3>
            <p className="text-sm text-slate-700">
              Generate unique recipes based on available ingredients, cuisine type, and budget
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <Flame className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Demand Prediction</h3>
            <p className="text-sm text-slate-700">
              AI predicts which recipes will be popular based on trends and customer feedback
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
            <Zap className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Profit Optimization</h3>
            <p className="text-sm text-slate-700">
              Automatically suggests recipes with optimal profit margins and market demand
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChefGenerator;
