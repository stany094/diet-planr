'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import FavoriteButton from './FavoriteButton'
import toast from 'react-hot-toast'

interface RecipeCardProps {
  recipe: {
    id: string
    title: string
    description: string
    ingredients: string[]
    instructions: string
    prep_time: number
    diet_tags: string[]
    image_url?: string
  }
  userId: string
}

export default function RecipeCard({ recipe, userId }: RecipeCardProps) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-semibold mb-2">{recipe.title}</h3>
          <FavoriteButton recipeId={recipe.id} userId={userId} />
        </div>
        
        <p className="text-gray-600 mb-4">{recipe.description}</p>
        
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">{recipe.prep_time} mins</span>
          <div className="flex gap-2">
            {recipe.diet_tags.map(tag => (
              <span
                key={tag}
                className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-green-600 hover:text-green-700 font-medium"
        >
          {showDetails ? 'Show Less' : 'View Recipe'}
        </button>

        {showDetails && (
          <div className="mt-4 pt-4 border-t">
            <h4 className="font-semibold mb-2">Ingredients:</h4>
            <ul className="list-disc list-inside mb-4 text-gray-700">
              {recipe.ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
            
            <h4 className="font-semibold mb-2">Instructions:</h4>
            <p className="text-gray-700 whitespace-pre-line">{recipe.instructions}</p>
          </div>
        )}
      </div>
    </div>
  )
}