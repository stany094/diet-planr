'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import DietSelector from '@/components/DietSelector'
import RecipeList from '@/components/RecipeList'
import MealPlanner from '@/components/MealPlanner'
import ShoppingList from '@/components/ShoppingList'
import toast from 'react-hot-toast'

type TabType = 'recipes' | 'planner' | 'shopping'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [userDiets, setUserDiets] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<TabType>('recipes')
  const router = useRouter()

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      router.push('/login')
      return
    }

    setUser(user)
    
    const { data } = await supabase
      .from('profiles')
      .select('diet_preferences')
      .eq('id', user.id)
      .single()

    if (data) {
      setUserDiets(data.diet_preferences || [])
    }
    
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    toast.success('Logged out successfully')
    router.push('/login')
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-xl">Loading...</div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">DietPlanr</h1>
          <button
            onClick={handleLogout}
            className="text-gray-600 hover:text-gray-900"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex space-x-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab('recipes')}
            className={`px-4 py-2 font-medium transition ${
              activeTab === 'recipes'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-green-600'
            }`}
          >
            Recipes
          </button>
          <button
            onClick={() => setActiveTab('planner')}
            className={`px-4 py-2 font-medium transition ${
              activeTab === 'planner'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-green-600'
            }`}
          >
            Meal Planner
          </button>
          <button
            onClick={() => setActiveTab('shopping')}
            className={`px-4 py-2 font-medium transition ${
              activeTab === 'shopping'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-green-600'
            }`}
          >
            Shopping List
          </button>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Diet Preferences (visible on all tabs) */}
          <div className="lg:col-span-1">
            <DietSelector userId={user.id} />
          </div>

          {/* Main Content - Changes based on tab */}
          <div className="lg:col-span-3">
            {activeTab === 'recipes' && (
              <>
                <h2 className="text-2xl font-semibold mb-6">Recommended Recipes</h2>
                <RecipeList userDiets={userDiets} />
              </>
            )}
            
            {activeTab === 'planner' && (
              <MealPlanner userId={user.id} />
            )}
            
            {activeTab === 'shopping' && (
              <ShoppingList userId={user.id} />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}