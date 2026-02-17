'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import RecipeCard from './RecipeCard'

interface Recipe {
  id: string
  title: string
  description: string
  ingredients: string[]
  instructions: string
  diet_tags: string[]
  prep_time: number
}

interface RecipeListProps {
  userDiets: string[]
  userId: string
}

export default function RecipeList({ userDiets, userId }: RecipeListProps) {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDiet, setSelectedDiet] = useState<string>('all')
  const [maxPrepTime, setMaxPrepTime] = useState<number>(60)

  useEffect(() => {
    loadRecipes()
  }, [])

  useEffect(() => {
    filterRecipes()
  }, [searchTerm, selectedDiet, maxPrepTime, recipes])

  const loadRecipes = async () => {
    let query = supabase.from('recipes').select('*')

    if (userDiets.length > 0) {
      query = query.overlaps('diet_tags', userDiets)
    }

    const { data, error } = await query

    if (data) {
      setRecipes(data)
      setFilteredRecipes(data)
    }
    setLoading(false)
  }

  const filterRecipes = () => {
    let filtered = recipes

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by diet tag
    if (selectedDiet !== 'all') {
      filtered = filtered.filter(recipe =>
        recipe.diet_tags.includes(selectedDiet)
      )
    }

    // Filter by prep time
    filtered = filtered.filter(recipe =>
      recipe.prep_time <= maxPrepTime
    )

    setFilteredRecipes(filtered)
  }

  if (loading) return <div className="text-center py-8">Loading recipes...</div>

  return (
    <div>
      {/* Search and Filter Bar */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Diet Filter */}
          <select
            value={selectedDiet}
            onChange={(e) => setSelectedDiet(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All Diets</option>
            <option value="vegan">Vegan</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="gluten-free">Gluten-Free</option>
            <option value="dairy-free">Dairy-Free</option>
            <option value="keto">Keto</option>
          </select>

          {/* Prep Time Filter */}
          <select
            value={maxPrepTime}
            onChange={(e) => setMaxPrepTime(Number(e.target.value))}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value={15}>Under 15 mins</option>
            <option value={30}>Under 30 mins</option>
            <option value={45}>Under 45 mins</option>
            <option value={60}>Under 60 mins</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-gray-600 mb-4">
        Found {filteredRecipes.length} recipes
      </p>

      {/* Recipe Grid */}
      {filteredRecipes.length === 0 ? (
        <div className="text-center py-8 bg-white rounded-lg shadow">
          <p className="text-gray-600">No recipes match your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} userId={userId} />
          ))}
        </div>
      )}
    </div>
  )
}