interface RecipeCardProps {
  recipe: {
    id: string
    title: string
    description: string
    prep_time: number
    diet_tags: string[]
  }
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{recipe.title}</h3>
        <p className="text-gray-600 mb-4">{recipe.description}</p>
        <div className="flex items-center justify-between">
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
      </div>
    </div>
  )
}