// === Basic Elements ===
let searchInput = document.getElementById("searchInput");
let categoryFilter = document.getElementById("categoryFilter");
let sortSelect = document.getElementById("sortSelect");
let recipesContainer = document.getElementById("recipesContainer");
let recipeModal = document.getElementById("recipeModal");
let closeModalBtn = document.getElementById("closeModalBtn");
let themeToggleBtn = document.getElementById("themeToggleBtn");

// Pagination
let pageInfo = document.getElementById("pageInfo");
let currentPage = 1;
let itemsPerPage = 8;

// Data
let allRecipes = [];
let filteredRecipes = [];
let searchTimeout;

// === Fetch Recipes ===
function loadRecipes() {
    recipesContainer.innerHTML = "<p>Loading recipes...</p>";

    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            allRecipes = data.meals || [];
            filteredRecipes = allRecipes;
            
            setupCategories();
            renderRecipes();
        })
        .catch(function() {
            recipesContainer.innerHTML = "<p>Error loading recipes.</p>";
        });
}

// === Categories (Array Methods) ===
function setupCategories() {
    let categories = allRecipes.map(function(recipe) {
        return recipe.strCategory;
    });

    let uniqueCategories = categories.filter(function(category, index) {
        return categories.indexOf(category) === index;
    });

    uniqueCategories.map(function(category) {
        let opt = document.createElement("option");
        opt.value = opt.textContent = category;
        categoryFilter.appendChild(opt);
    });
}

// === Render Recipes (Array Map) ===
function renderRecipes() {
    recipesContainer.innerHTML = "";

    let startIndex = (currentPage - 1) * itemsPerPage;
    let pageRecipes = filteredRecipes.slice(startIndex, startIndex + itemsPerPage);

    if (pageRecipes.length === 0) {
        recipesContainer.innerHTML = "<p>No recipes found.</p>";
        pageInfo.textContent = "Page 0 of 0";
        return;
    }

    let htmlContent = pageRecipes.map(function(recipe) {
        return `
            <div class="recipe-card">
                <img src="${recipe.strMealThumb}" class="recipe-img">
                <div class="recipe-info">
                    <span class="recipe-category">${recipe.strCategory}</span>
                    <h3 class="recipe-title">${recipe.strMeal}</h3>
                    <div class="recipe-actions">
                        <button class="btn-primary" onclick="viewRecipe('${recipe.idMeal}')">View Recipe</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    recipesContainer.innerHTML = htmlContent;

    let totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);
    pageInfo.textContent = "Page " + currentPage + " of " + (totalPages || 1);
}

// === Search, Filter, Sort ===
function applyFiltersAndSort() {
    let searchText = searchInput.value.toLowerCase();
    let selectedCategory = categoryFilter.value;

    let newResults = allRecipes.filter(function(recipe) {
        let matchesSearch = recipe.strMeal.toLowerCase().includes(searchText);
        let matchesCategory = (selectedCategory === "All" || recipe.strCategory === selectedCategory);
        return matchesSearch && matchesCategory;
    });

    let sortValue = sortSelect.value;
    if (sortValue === "az") {
        newResults.sort(function(a, b) { return a.strMeal > b.strMeal ? 1 : -1; });
    } else if (sortValue === "za") {
        newResults.sort(function(a, b) { return a.strMeal < b.strMeal ? 1 : -1; });
    }

    filteredRecipes = newResults;
    currentPage = 1;
    renderRecipes();
}

// === Event Listeners ===
searchInput.addEventListener("input", function() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(function() {
        applyFiltersAndSort();
    }, 400); 
});

categoryFilter.addEventListener("change", applyFiltersAndSort);
sortSelect.addEventListener("change", applyFiltersAndSort);

document.getElementById("nextPageBtn").addEventListener("click", function() {
    let totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderRecipes();
    }
});

document.getElementById("prevPageBtn").addEventListener("click", function() {
    if (currentPage > 1) {
        currentPage--;
        renderRecipes();
    }
});

// === View Recipe Modal (Array Find) ===
function viewRecipe(id) {
    let recipe = allRecipes.find(function(r) { return r.idMeal === id; });

    if (recipe) {
        // Retrieve dynamic ingredients using Array Map to avoid loops!
        let nums = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
        let ingredientsHTML = nums.map(function(num) {
            let ingredientName = recipe["strIngredient" + num];
            let ingredientMeasure = recipe["strMeasure" + num];
            
            if (ingredientName && ingredientName.trim() !== "") {
                return `<li>${ingredientName} - ${ingredientMeasure}</li>`;
            }
            return ""; 
        }).join("");

        document.getElementById("modalBody").innerHTML = `
            <h2>${recipe.strMeal}</h2>
            <img src="${recipe.strMealThumb}" style="width:100%; border-radius:10px;">
            <h3>Ingredients</h3>
            <ul>${ingredientsHTML}</ul>
            <h3>Instructions</h3>
            <p>${recipe.strInstructions}</p>
        `;
        recipeModal.classList.remove("hidden");
    }
}

closeModalBtn.addEventListener("click", function() {
    recipeModal.classList.add("hidden");
});

// === Simple Dark Mode ===
let savedTheme = localStorage.getItem("culina_theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
themeToggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeToggleBtn.addEventListener("click", function() {
    let theme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    themeToggleBtn.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("culina_theme", theme);
});

// Run
loadRecipes();