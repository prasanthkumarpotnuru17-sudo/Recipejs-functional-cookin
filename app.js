// ================= DATA =================

const recipes = [
    { id: 1, title: "Spaghetti Carbonara", time: 25, difficulty: "easy", description: "Classic Italian pasta.", category: "pasta" },
    { id: 2, title: "Chicken Tikka Masala", time: 45, difficulty: "medium", description: "Spicy creamy curry.", category: "curry" },
    { id: 3, title: "Croissants", time: 180, difficulty: "hard", description: "Buttery French pastry.", category: "baking" },
    { id: 4, title: "Greek Salad", time: 15, difficulty: "easy", description: "Fresh veggie salad.", category: "salad" },
    { id: 5, title: "Beef Wellington", time: 120, difficulty: "hard", description: "Beef wrapped in pastry.", category: "meat" },
    { id: 6, title: "Vegetable Stir Fry", time: 20, difficulty: "easy", description: "Quick mixed veggies.", category: "vegetarian" },
    { id: 7, title: "Pad Thai", time: 30, difficulty: "medium", description: "Thai noodles.", category: "noodles" },
    { id: 8, title: "Margherita Pizza", time: 60, difficulty: "medium", description: "Classic pizza.", category: "pizza" }
];

// ================= STATE =================

let currentFilter = "all";
let currentSort = "none";

// ================= DOM =================

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortButtons = document.querySelectorAll(".sort-btn");

// ================= RENDER =================

const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">
                    ${recipe.difficulty}
                </span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

const renderRecipes = (data) => {
    recipeContainer.innerHTML = data.map(createRecipeCard).join("");
};

// ================= FILTER =================

const applyFilter = (data, type) => {
    if (type === "easy") return data.filter(r => r.difficulty === "easy");
    if (type === "medium") return data.filter(r => r.difficulty === "medium");
    if (type === "hard") return data.filter(r => r.difficulty === "hard");
    if (type === "quick") return data.filter(r => r.time <= 30);
    return data;
};

// ================= SORT =================

const applySort = (data, type) => {
    if (type === "name") return [...data].sort((a, b) => a.title.localeCompare(b.title));
    if (type === "time") return [...data].sort((a, b) => a.time - b.time);
    return data;
};

// ================= UPDATE =================

const updateDisplay = () => {
    let result = recipes;
    result = applyFilter(result, currentFilter);
    result = applySort(result, currentSort);
    renderRecipes(result);
};

// ================= EVENTS =================

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;

        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        updateDisplay();
    });
});

sortButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentSort = btn.dataset.sort;

        sortButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        updateDisplay();
    });
});

// ================= INIT =================

updateDisplay();
