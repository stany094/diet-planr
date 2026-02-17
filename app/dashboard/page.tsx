'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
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
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation Bar */}
      <nav className="bg-white shadow-md fixed top-0 w-full z-10">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left side - Logo and mobile menu button */}
            <div className="flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden mr-4 text-gray-600 hover:text-green-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-2xl font-bold text-green-600">DietPlanr</h1>
            </div>

            {/* Right side - User menu */}
            <div className="flex items-center gap-4">
              <Link 
                href="/favorites" 
                className="hidden sm:block text-gray-600 hover:text-green-600"
              >
                Favorites
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-16 left-0 w-full bg-white shadow-md z-20">
          <div className="px-4 py-2 space-y-2">
            <button
              onClick={() => {
                setActiveTab('recipes')
                setMobileMenuOpen(false)
              }}
              className={`w-full text-left px-4 py-3 rounded-lg ${
                activeTab === 'recipes' 
                  ? 'bg-green-50 text-green-600' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              📖 Recipes
            </button>
            <button
              onClick={() => {
                setActiveTab('planner')
                setMobileMenuOpen(false)
              }}
              className={`w-full text-left px-4 py-3 rounded-lg ${
                activeTab === 'planner' 
                  ? 'bg-green-50 text-green-600' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              📅 Meal Planner
            </button>
            <button
              onClick={() => {
                setActiveTab('shopping')
                setMobileMenuOpen(false)
              }}
              className={`w-full text-left px-4 py-3 rounded-lg ${
                activeTab === 'shopping' 
                  ? 'bg-green-50 text-green-600' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              🛒 Shopping List
            </button>
            <Link
              href="/favorites"
              className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              ❤️ Favorites
            </Link>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="pt-16 flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 bg-white shadow-md fixed left-0 top-16 bottom-0 overflow-y-auto">
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Menu</h2>
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('recipes')}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  activeTab === 'recipes' 
                    ? 'bg-green-50 text-green-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl">📖</span>
                  <span>Recipes</span>
                </span>
              </button>
              
              <button
                onClick={() => setActiveTab('planner')}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  activeTab === 'planner' 
                    ? 'bg-green-50 text-green-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl">📅</span>
                  <span>Meal Planner</span>
                </span>
              </button>
              
              <button
                onClick={() => setActiveTab('shopping')}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  activeTab === 'shopping' 
                    ? 'bg-green-50 text-green-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl">🛒</span>
                  <span>Shopping List</span>
                </span>
              </button>
              
              <Link
                href="/favorites"
                className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition"
              >
                <span className="text-xl">❤️</span>
                <span>Favorites</span>
              </Link>
            </nav>

            {/* Diet Preferences in Sidebar */}
            <div className="mt-8 pt-4 border-t">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Your Diet Preferences
              </h3>
              <DietSelector userId={user.id} />
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 lg:ml-64">
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Page Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {activeTab === 'recipes' && '🍽️ Browse Recipes'}
                {activeTab === 'planner' && '📅 Weekly Meal Planner'}
                {activeTab === 'shopping' && '🛒 Your Shopping List'}
              </h2>
              <p className="text-gray-600 mt-1">
                {activeTab === 'recipes' && 'Discover meals tailored to your diet'}
                {activeTab === 'planner' && 'Plan your meals for the week ahead'}
                {activeTab === 'shopping' && 'Everything you need for your meal plan'}
              </p>
            </div>

            {/* Diet Preferences (Mobile Only) */}
            <div className="lg:hidden mb-6">
              <details className="bg-white rounded-lg shadow-sm">
                <summary className="px-4 py-3 font-medium text-gray-700 cursor-pointer">
                  ⚙️ Your Diet Preferences
                </summary>
                <div className="p-4 border-t">
                  <DietSelector userId={user.id} />
                </div>
              </details>
            </div>

            {/* Tab Content */}
            <div className="mt-6">
              {activeTab === 'recipes' && (
                <RecipeList userDiets={userDiets} userId={user.id} />
              )}
              
              {activeTab === 'planner' && (
                <MealPlanner userId={user.id} />
              )}
              
              {activeTab === 'shopping' && (
                <ShoppingList userId={user.id} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}