// Recipe data used throughout the website.
// Each recipe contains the information shown on its card and details page.

const recipes = [
  {
    id: 1,
    name: "Avocado Garden Toast",
    category: "Breakfast",
    time: 15,
    servings: 2,
    difficulty: "Easy",
    image: "images/recipes/avocado-garden-toast.jpg",
    description: "Creamy avocado, fresh herbs and a squeeze of lemon on crisp golden toast.",
    ingredients: ["2 slices sourdough bread", "1 ripe avocado", "1 tsp lemon juice", "Fresh parsley", "Salt and black pepper"],
    steps: ["Toast the sourdough until golden and crisp.", "Mash the avocado with lemon juice, salt and pepper.", "Spread over the toast and finish with fresh parsley."]
  },
  {
    id: 2,
    name: "Summer Berry Pancakes",
    category: "Breakfast",
    time: 25,
    servings: 3,
    difficulty: "Easy",
    image: "images/recipes/summer-berry-pancakes.jpg",
    description: "Fluffy pancakes topped with fresh berries and a touch of maple syrup.",
    ingredients: ["1 cup all-purpose flour", "1 egg", "¾ cup milk", "1 tbsp sugar", "Mixed fresh berries", "Maple syrup"],
    steps: ["Whisk flour, egg, milk and sugar until just combined.", "Pour small portions into a warm greased pan.", "Flip when bubbles appear, then serve with berries and syrup."]
  },
  {
    id: 3,
    name: "Mediterranean Chickpea Bowl",
    category: "Lunch",
    time: 20,
    servings: 2,
    difficulty: "Easy",
    image: "images/recipes/mediterranean-chickpea-bowl.jpg",
    description: "A colorful bowl of chickpeas, crisp vegetables and a bright lemon dressing.",
    ingredients: ["1 cup cooked chickpeas", "1 cucumber", "1 cup cherry tomatoes", "½ red onion", "2 tbsp olive oil", "1 tbsp lemon juice"],
    steps: ["Chop the cucumber, tomatoes and red onion.", "Combine vegetables with chickpeas in a bowl.", "Whisk olive oil and lemon juice, pour over and toss gently."]
  },
  {
    id: 4,
    name: "Creamy Tomato Pasta",
    category: "Dinner",
    time: 30,
    servings: 2,
    difficulty: "Easy",
    image: "images/recipes/creamy-tomato-pasta.jpg",
    description: "A comforting pasta tossed in a silky tomato sauce with fresh basil.",
    ingredients: ["200 g pasta", "1 cup tomato passata", "¼ cup cooking cream", "2 garlic cloves", "Fresh basil", "Parmesan cheese"],
    steps: ["Cook pasta in salted boiling water until al dente.", "Sauté garlic, add tomato passata and simmer for 8 minutes.", "Stir in cream, add pasta and finish with basil and parmesan."]
  },
  {
    id: 5,
    name: "Chocolate Fudge Cake",
    category: "Desserts",
    time: 50,
    servings: 8,
    difficulty: "Medium",
    image: "images/recipes/chocolate-fudge-cake.jpg",
    description: "Rich, soft chocolate cake for the moments that call for something sweet.",
    ingredients: ["1 cup flour", "½ cup cocoa powder", "¾ cup sugar", "2 eggs", "½ cup milk", "½ cup melted butter"],
    steps: ["Preheat the oven to 180°C and prepare a cake tin.", "Mix dry ingredients, then whisk in eggs, milk and butter.", "Bake for 30–35 minutes and allow to cool before serving."]
  },
  {
    id: 6,
    name: "Mango Sunrise Smoothie",
    category: "Drinks",
    time: 10,
    servings: 2,
    difficulty: "Easy",
    image: "images/recipes/mango-sunrise-smoothie.jpg",
    description: "A refreshing blend of mango, banana and yogurt for a sunny start.",
    ingredients: ["1 cup frozen mango", "1 banana", "½ cup plain yogurt", "½ cup milk", "1 tsp honey"],
    steps: ["Add all ingredients to a blender.", "Blend until smooth and creamy.", "Pour into glasses and serve immediately."]
  },
  {
    id: 7,
    name: "Green Goddess Salad",
    category: "Healthy",
    time: 15,
    servings: 2,
    difficulty: "Easy",
    image: "images/recipes/green-goddess-salad.jpg",
    description: "Crisp greens, avocado and cucumber with a fresh herby dressing.",
    ingredients: ["2 cups mixed greens", "1 avocado", "½ cucumber", "¼ cup green peas", "2 tbsp yogurt", "Lemon and herbs"],
    steps: ["Wash and dry the greens and slice the vegetables.", "Mix yogurt with lemon juice and chopped herbs.", "Arrange everything in a bowl and drizzle with dressing."]
  },
  {
    id: 8,
    name: "Garlic Butter Salmon",
    category: "Dinner",
    time: 25,
    servings: 2,
    difficulty: "Medium",
    image: "images/recipes/garlic-butter-salmon.jpg",
    description: "Tender salmon with a simple garlic butter sauce and fresh lemon.",
    ingredients: ["2 salmon fillets", "1 tbsp butter", "2 garlic cloves", "½ lemon", "Fresh dill", "Salt and pepper"],
    steps: ["Season salmon with salt and pepper.", "Sear in a pan until nearly cooked through.", "Add butter and garlic, spoon over the salmon and finish with lemon and dill."]
  },
  {
    id: 9,
    name: "Strawberry Yogurt Parfait",
    category: "Breakfast",
    time: 10,
    servings: 1,
    difficulty: "Easy",
    image: "images/recipes/strawberry-yogurt-parfait.jpg",
    description: "Layers of creamy yogurt, juicy strawberries and crunchy granola.",
    ingredients: ["¾ cup Greek yogurt", "½ cup strawberries", "¼ cup granola", "1 tsp honey"],
    steps: ["Slice the strawberries.", "Layer yogurt, strawberries and granola in a glass.", "Drizzle with honey and enjoy."]
  }
];
