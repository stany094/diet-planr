'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import RecipeCard from './RecipeCard'

interface Recipe {
  id: string
  title: string
  description: string
  ingredients: string[]
  diet_tags: string[]
  prep_time: number
}

export default function RecipeList({ userDiets }: { userDiets: string[] }) {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRecipes()
  }, [])

  const loadRecipes = async () => {
    let query = supabase.from('recipes').select('*')

    if (userDiets.length > 0) {
      query = query.overlaps('diet_tags', userDiets)
    }

    const { data, error } = await query

    if (data) {
      setRecipes(data)
    }
    setLoading(false)
  }

  if (loading) return <div className="text-center py-8">Loading recipes...</div>

  if (recipes.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No recipes found for your dietary preferences.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map(recipe => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  )
}
