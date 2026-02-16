'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import DietSelector from '@/components/DietSelector'
import RecipeList from '@/components/RecipeList'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [userDiets, setUserDiets] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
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
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <DietSelector userId={user.id} />
          </div>
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-semibold mb-6">Recommended Recipes</h2>
            <RecipeList userDiets={userDiets} />
          </div>
        </div>
      </main>
    </div>
  )
}