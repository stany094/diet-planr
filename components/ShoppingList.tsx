'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'

interface Recipe {
  id: string
  title: string
  ingredients: string[]
}

export default function ShoppingList({ userId }: { userId: string }) {
  const [shoppingList, setShoppingList] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [mealPlan, setMealPlan] = useState<any>(null)

  useEffect(() => {
    loadMealPlan()
  }, [])

  const loadMealPlan = async () => {
    // Get current week's Monday
    const today = new Date()
    const monday = getMonday(today)
    
    const { data: mealPlanData } = await supabase
      .from('meal_plans')
      .select('*')
      .eq('user_id', userId)
      .eq('week_start_date', monday.toISOString().split('T')[0])
      .single()

    if (mealPlanData) {
      setMealPlan(mealPlanData)
      await generateShoppingList(mealPlanData.meals)
    }
    setLoading(false)
  }

  const getMonday = (date: Date) => {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day + (day === 0 ? -6 : 1)
    return new Date(d.setDate(diff))
  }

  const generateShoppingList = async (meals: any) => {
    // Get all recipe IDs from meal plan
    const recipeIds = Object.values(meals).filter(id => id)
    
    if (recipeIds.length === 0) {
      setShoppingList([])
      return
    }

    // Fetch all recipes
    const { data: recipes } = await supabase
      .from('recipes')
      .select('title, ingredients')
      .in('id', recipeIds)

    if (recipes) {
      // Combine all ingredients and remove duplicates
      const allIngredients = recipes.flatMap(r => r.ingredients)
      const uniqueIngredients = [...new Set(allIngredients)]
      setShoppingList(uniqueIngredients)
    }
  }

  const copyToClipboard = () => {
    const list = shoppingList.join('\n• ')
    navigator.clipboard.writeText(`Shopping List:\n• ${list}`)
    toast.success('Copied to clipboard!')
  }

  if (loading) return <div>Loading shopping list...</div>

  if (!mealPlan || Object.keys(mealPlan.meals || {}).filter(k => mealPlan.meals[k]).length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <h2 className="text-2xl font-semibold mb-4">Shopping List</h2>
        <p className="text-gray-600">
          No meal plan for this week. Create a meal plan first to generate a shopping list!
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Shopping List</h2>
        <button
          onClick={copyToClipboard}
          className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          Copy List
        </button>
      </div>

      {shoppingList.length === 0 ? (
        <p className="text-gray-600">No ingredients to show.</p>
      ) : (
        <ul className="space-y-2">
          {shoppingList.map((item, index) => (
            <li key={index} className="flex items-center gap-3 p-2 border-b">
              <input
                type="checkbox"
                className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                onChange={(e) => {
                  const li = e.target.closest('li')
                  if (li) {
                    li.style.textDecoration = e.target.checked ? 'line-through' : 'none'
                    li.style.color = e.target.checked ? '#9CA3AF' : 'inherit'
                  }
                }}
              />
              <span className="flex-1">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
