'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'

const DIET_OPTIONS = [
  'Gluten-Free',
  'Vegan',
  'Vegetarian',
  'Dairy-Free',
  'Keto',
  'Paleo',
  'Low-Carb',
  'Diabetic-Friendly'
]

export default function DietSelector({ userId }: { userId: string }) {
  const [selectedDiets, setSelectedDiets] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUserPreferences()
  }, [])

  const loadUserPreferences = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('diet_preferences')
      .eq('id', userId)
      .single()

    if (data) {
      setSelectedDiets(data.diet_preferences || [])
    }
    setLoading(false)
  }

  const toggleDiet = (diet: string) => {
    setSelectedDiets(prev =>
      prev.includes(diet)
        ? prev.filter(d => d !== diet)
        : [...prev, diet]
    )
  }

  const savePreferences = async () => {
    setLoading(true)
    const { error } = await supabase
      .from('profiles')
      .update({ diet_preferences: selectedDiets })
      .eq('id', userId)

    if (error) {
      toast.error('Failed to save preferences')
    } else {
      toast.success('Preferences saved!')
    }
    setLoading(false)
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Your Dietary Preferences</h2>
      <div className="grid grid-cols-2 gap-3">
        {DIET_OPTIONS.map(diet => (
          <button
            key={diet}
            onClick={() => toggleDiet(diet)}
            className={`p-3 rounded-lg border transition ${
              selectedDiets.includes(diet)
                ? 'bg-green-500 text-white border-green-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-green-500'
            }`}
          >
            {diet}
          </button>
        ))}
      </div>
      <button
        onClick={savePreferences}
        disabled={loading}
        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Save Preferences'}
      </button>
    </div>
  )
}