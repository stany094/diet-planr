'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'

interface Recipe {
  id: string
  title: string
  diet_tags: string[]
}

interface MealPlan {
  [key: string]: string | null // day -> recipe_id
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function MealPlanner({ userId }: { userId: string }) {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [mealPlan, setMealPlan] = useState<MealPlan>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [selectedRecipe, setSelectedRecipe] = useState<{[key: string]: string}>({})

  useEffect(() => {
    loadRecipes()
    loadMealPlan()
  }, [])

  const loadRecipes = async () => {
    const { data } = await supabase
      .from('recipes')
      .select('id, title, diet_tags')
    
    if (data) setRecipes(data)
  }

  const loadMealPlan = async () => {
    // Get current week's Monday
    const today = new Date()
    const monday = getMonday(today)
    
    const { data } = await supabase
      .from('meal_plans')
      .select('*')
      .eq('user_id', userId)
      .eq('week_start_date', monday.toISOString().split('T')[0])
      .single()

    if (data) {
      setMealPlan(data.meals || {})
    }
    setLoading(false)
  }

  const getMonday = (date: Date) => {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day + (day === 0 ? -6 : 1)
    return new Date(d.setDate(diff))
  }

  const assignRecipeToDay = (day: string, recipeId: string) => {
    setSelectedRecipe(prev => ({
      ...prev,
      [day]: recipeId
    }))
  }

  const saveMealPlan = async () => {
    setSaving(true)
    const today = new Date()
    const monday = getMonday(today)

    const { error } = await supabase
      .from('meal_plans')
      .upsert({
        user_id: userId,
        week_start_date: monday.toISOString().split('T')[0],
        meals: selectedRecipe
      })

    if (error) {
      toast.error('Failed to save meal plan')
    } else {
      toast.success('Meal plan saved!')
      setMealPlan(selectedRecipe)
    }
    setSaving(false)
  }

  if (loading) return <div>Loading meal planner...</div>

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-semibold mb-6">Weekly Meal Planner</h2>
      
      <div className="space-y-4">
        {DAYS.map(day => (
          <div key={day} className="flex items-center gap-4 p-3 border rounded-lg">
            <span className="w-24 font-medium">{day}</span>
            <select
              value={selectedRecipe[day] || mealPlan[day] || ''}
              onChange={(e) => assignRecipeToDay(day, e.target.value)}
              className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select a recipe</option>
              {recipes.map(recipe => (
                <option key={recipe.id} value={recipe.id}>
                  {recipe.title}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <button
        onClick={saveMealPlan}
        disabled={saving}
        className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Meal Plan'}
      </button>
    </div>
  )
}
