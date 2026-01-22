import Link from "next/link";

const recipes = [
  {
    id: 1,
    name: "Perfect Ribeye Steak",
    cookTime: "12 min",
    difficulty: "Medium",
    category: "Meat",
    description: "Restaurant-quality steak with a perfect sear and medium-rare center.",
  },
  {
    id: 2,
    name: "Garlic Butter Salmon",
    cookTime: "10 min",
    difficulty: "Easy",
    category: "Seafood",
    description: "Flaky, tender salmon with a golden crust and herb butter.",
  },
  {
    id: 3,
    name: "Pasta Carbonara",
    cookTime: "20 min",
    difficulty: "Medium",
    category: "Pasta",
    description: "Creamy Italian classic with crispy pancetta and parmesan.",
  },
  {
    id: 4,
    name: "Crispy Fried Eggs",
    cookTime: "5 min",
    difficulty: "Easy",
    category: "Breakfast",
    description: "Golden edges, runny yolk - the perfect fried egg every time.",
  },
  {
    id: 5,
    name: "Pan-Seared Chicken",
    cookTime: "15 min",
    difficulty: "Easy",
    category: "Meat",
    description: "Juicy chicken breast with crispy skin and herb seasoning.",
  },
  {
    id: 6,
    name: "Vegetable Stir-Fry",
    cookTime: "10 min",
    difficulty: "Easy",
    category: "Vegetarian",
    description: "Colorful veggies with a savory soy-ginger sauce.",
  },
  {
    id: 7,
    name: "Seared Scallops",
    cookTime: "8 min",
    difficulty: "Hard",
    category: "Seafood",
    description: "Restaurant-quality scallops with a golden caramelized crust.",
  },
  {
    id: 8,
    name: "French Omelette",
    cookTime: "5 min",
    difficulty: "Hard",
    category: "Breakfast",
    description: "Silky, perfectly folded omelette with no browning.",
  },
];

const difficultyColors: Record<string, string> = {
  Easy: "bg-green-500/10 text-green-500",
  Medium: "bg-accent/10 text-accent",
  Hard: "bg-red-500/10 text-red-500",
};

export default function Recipes() {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Recipes</h1>
          <p className="text-muted">Dishes optimized for Gambit cooking</p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", "Meat", "Seafood", "Pasta", "Breakfast", "Vegetarian"].map(
            (category) => (
              <button
                key={category}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  category === "All"
                    ? "bg-accent text-background"
                    : "bg-surface hover:bg-surface-light"
                }`}
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* Recipe Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="group overflow-hidden rounded-2xl border border-surface-light bg-surface transition-colors hover:border-accent/30"
            >
              {/* Image Placeholder */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-surface-light to-background">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="rounded-full bg-accent/10 p-4">
                    <svg
                      className="h-8 w-8 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.125-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.17c0 .62-.504 1.124-1.125 1.124H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265zm-3 0a.375.375 0 11-.53 0L9 2.845l.265.265zm6 0a.375.375 0 11-.53 0L15 2.845l.265.265z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="absolute right-3 top-3">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-medium ${difficultyColors[recipe.difficulty]}`}
                  >
                    {recipe.difficulty}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="mb-1 text-xs text-muted">{recipe.category}</div>
                <h3 className="mb-2 font-semibold">{recipe.name}</h3>
                <p className="mb-4 text-sm text-muted line-clamp-2">
                  {recipe.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {recipe.cookTime}
                  </div>
                  <Link
                    href="/dashboard"
                    className="rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-background transition-colors hover:bg-accent-light"
                  >
                    Start
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
