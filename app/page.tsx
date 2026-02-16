import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-green-600 mb-4">DietPlanner</h1>
          <p className="text-2xl text-gray-600 mb-8">
            Personalized meal planning for your dietary restrictions
          </p>
          <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
            Get recipe recommendations based on your specific dietary needs. 
            Whether you're gluten-free, vegan, or have other restrictions, 
            we've got you covered.
          </p>
          <div className="space-x-4">
            <Link
              href="/signup"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg text-lg font-semibold border-2 border-green-600 hover:bg-green-50 transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}