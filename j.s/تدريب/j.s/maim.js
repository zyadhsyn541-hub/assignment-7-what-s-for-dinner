// 1. قاعدة بيانات الوصفات (Array of Objects)
const recipes = [
  {
    title: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    rating: "4.8",
    reviews: "(234 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    difficulty: "Easy",
    cuisine: "Italian",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=900&q=80",
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water"
    ],
    instructions: [
      "Boil a large pot of salted water and cook spaghetti until al dente.",
      "Fry the diced pancetta in a pan until crispy, then turn off the heat.",
      "Whisk eggs, Pecorino, Parmesan, and plenty of black pepper in a bowl.",
      "Toss hot pasta with pancetta, then mix in the egg sauce off the heat using pasta water."
    ],
    nutrition: { Calories: "580 kcal", Protein: "28g", Carbs: "65g", Fat: "22g" },
    tips: [
      "Never add the egg mixture over direct heat or it will scramble.",
      "Save a full cup of starchy pasta water to adjust the sauce creaminess."
    ]
  },
  {
    title: "Egyptian Koshary",
    description: "Egypt's iconic street food layering rice, lentils, pasta, and spicy tomato sauce",
    rating: "4.9",
    reviews: "(512 reviews)",
    prepTime: "25 min",
    cookTime: "35 min",
    servings: "6 people",
    difficulty: "Medium",
    cuisine: "Egyptian",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    ingredients: [
      "1 cup brown lentils, soaked",
      "1 cup short-grain rice & 1/2 cup vermicelli",
      "2 cups small elbow macaroni",
      "3 large onions, thinly sliced for crispy topping",
      "400g crushed tomatoes with garlic and vinegar",
      "1 cup cooked chickpeas"
    ],
    instructions: [
      "Fry sliced onions in oil until deep golden and crispy, then drain on paper towels.",
      "Use the onion-infused oil to toast vermicelli, add rice, lentils, and water to cook.",
      "Boil macaroni separately and simmer garlic-vinegar tomato sauce with cumin.",
      "Layer rice-lentils, pasta, tomato sauce, chickpeas, and top with crispy onions."
    ],
    nutrition: { Calories: "520 kcal", Protein: "18g", Carbs: "88g", Fat: "11g" },
    tips: [
      "Use the same oil from frying the onions to cook the rice and sauce for authentic flavor.",
      "Serve with spicy chili oil (Shatta) and garlic-lemon vinegar (Dakka) on the side."
    ]
  },
  {
    title: "Grilled Chicken Shawarma",
    description: "Tender spiced chicken thighs wrapped with garlic toum and pickles",
    rating: "4.9",
    reviews: "(410 reviews)",
    prepTime: "20 min",
    cookTime: "25 min",
    servings: "4 people",
    difficulty: "Easy",
    cuisine: "Middle Eastern",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=80",
    ingredients: [
      "700g boneless chicken thighs",
      "3 tbsp Greek yogurt & 2 tbsp lemon juice",
      "1 tbsp shawarma spice blend (cumin, paprika, cardamom)",
      "4 cloves minced garlic",
      "Flatbread, garlic sauce (toum), and pickled turnips"
    ],
    instructions: [
      "Marinate chicken thighs in yogurt, lemon, garlic, olive oil, and spices for at least 1 hour.",
      "Sear chicken on a hot grill pan until charred and cooked through, then slice thinly.",
      "Spread garlic sauce on warm flatbread, add sliced chicken and pickles, and toast the wrap."
    ],
    nutrition: { Calories: "490 kcal", Protein: "36g", Carbs: "42g", Fat: "19g" },
    tips: [
      "Chicken thighs stay much juicier than chicken breasts when grilled at high heat.",
      "Toast the rolled sandwich in the pan with a little chicken fat for a crispy crust."
    ]
  },
  {
    title: "Classic Smash Burger",
    description: "Crispy-edged double beef patties with melted cheddar and house burger sauce",
    rating: "4.7",
    reviews: "(328 reviews)",
    prepTime: "10 min",
    cookTime: "10 min",
    servings: "2 people",
    difficulty: "Easy",
    cuisine: "American",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    ingredients: [
      "400g ground beef (80/20 lean-to-fat ratio)",
      "4 slices sharp cheddar cheese",
      "2 toasted brioche burger buns",
      "Dill pickle slices & shredded lettuce",
      "Mayo, ketchup, and yellow mustard for sauce"
    ],
    instructions: [
      "Divide beef into 4 loose balls without overworking the meat.",
      "Place balls on a smoking-hot skillet and smash flat immediately with a spatula.",
      "Season with salt and pepper, flip after 2 minutes, add cheese, and stack onto toasted buns."
    ],
    nutrition: { Calories: "690 kcal", Protein: "41g", Carbs: "38g", Fat: "42g" },
    tips: [
      "Use 80/20 ground beef so the patties stay juicy and form a crispy crust.",
      "Toast the brioche buns with butter so they don't get soggy from the sauce."
    ]
  },
  {
    title: "Chicken Tikka Masala",
    description: "Roasted marinated chicken chunks in a rich, spiced creamy tomato curry",
    rating: "4.8",
    reviews: "(295 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    difficulty: "Medium",
    cuisine: "Indian",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredients: [
      "600g chicken breast, cubed",
      "1/2 cup plain yogurt & 1 tbsp garam masala",
      "1 can (400g) tomato puree",
      "1/2 cup heavy cream",
      "Fresh ginger, garlic, and cilantro for garnish"
    ],
    instructions: [
      "Coat chicken in yogurt, ginger, garlic, and spices, then broil or pan-sear until charred.",
      "Simmer tomato puree with butter, cumin, and paprika for 15 minutes.",
      "Stir in heavy cream and cooked chicken, simmer 5 minutes, and serve with basmati rice."
    ],
    nutrition: { Calories: "540 kcal", Protein: "39g", Carbs: "24g", Fat: "31g" },
    tips: [
      "Char the chicken slightly before adding it to the sauce for a smoky tandoor taste.",
      "Add a pinch of sugar or honey if the tomatoes taste too acidic."
    ]
  }
];

// 2. المتغيرات وعناصر الـ DOM
let currentIndex = 0;
let activeTab = "ingredients";

const tryBtn = document.getElementById("try-another-btn");
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContent = document.getElementById("tab-content");
const bookmarkBtn = document.getElementById("bookmark-btn");

// 3. دالة عرض بيانات الوصفة في الصفحة
function renderRecipe(index) {
  const recipe = recipes[index];

  document.getElementById("recipe-title").textContent = recipe.title;
  document.getElementById("recipe-desc").textContent = recipe.description;
  document.getElementById("recipe-rating").textContent = recipe.rating;
  document.getElementById("recipe-reviews").textContent = recipe.reviews;
  document.getElementById("prep-time").textContent = recipe.prepTime;
  document.getElementById("cook-time").textContent = recipe.cookTime;
  document.getElementById("servings").textContent = recipe.servings;
  document.getElementById("tag-difficulty").textContent = recipe.difficulty;
  document.getElementById("tag-cuisine").textContent = recipe.cuisine;
  document.getElementById("recipe-img").src = recipe.image;

  bookmarkBtn.classList.remove("saved");
  renderTabContent();
}

// 4. دالة عرض محتوى التبويب المختار
function renderTabContent() {
  const recipe = recipes[currentIndex];

  if (activeTab === "ingredients") {
    tabContent.innerHTML = `
      <ul class="item-list">
        ${recipe.ingredients
          .map((item, i) => `<li><span class="step-num">${i + 1}</span> ${item}</li>`)
          .join("")}
      </ul>
    `;
  } else if (activeTab === "instructions") {
    tabContent.innerHTML = `
      <ul class="item-list">
        ${recipe.instructions
          .map((step, i) => `<li><span class="step-num">${i + 1}</span> ${step}</li>`)
          .join("")}
      </ul>
    `;
  } else if (activeTab === "nutrition") {
    tabContent.innerHTML = `
      <div class="nutrition-grid">
        ${Object.entries(recipe.nutrition)
          .map(([key, val]) => `<div class="nutri-card"><span>${key}</span><strong>${val}</strong></div>`)
          .join("")}
      </div>
    `;
  } else if (activeTab === "tips") {
    tabContent.innerHTML = `
      <ul class="item-list">
        ${recipe.tips
          .map((tip) => `<li><span class="step-num"><i class="fa-solid fa-check"></i></span> ${tip}</li>`)
          .join("")}
      </ul>
    `;
  }
}

// 5. زرار التبديل العشوائي بدون تكرار نفس الأكلة مرتين ورا بعض
tryBtn.addEventListener("click", () => {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * recipes.length);
  } while (newIndex === currentIndex && recipes.length > 1);

  currentIndex = newIndex;
  renderRecipe(currentIndex);
});

// 6. التنقل بين التبويبات
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    renderTabContent();
  });
});

// 7. تفعيل زرار الحفظ
bookmarkBtn.addEventListener("click", () => {
  bookmarkBtn.classList.toggle("saved");
});

// تشغيل أول وصفة عند فتح الصفحة
renderRecipe(currentIndex);