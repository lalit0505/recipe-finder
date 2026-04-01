async function searchRecipes() {
  const query = document.getElementById("searchInput").value;

  const loading = document.getElementById("loading");
  const container = document.getElementById("recipesContainer");

  loading.style.display = "block";
  container.innerHTML = "";

  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
  const data = await response.json();

  loading.style.display = "none";

  if (data.meals) {
    data.meals.forEach(recipe => {
      const div = document.createElement("div");
      div.classList.add("recipe");

      div.innerHTML = `
        <img src="${recipe.strMealThumb}">
        <h3>${recipe.strMeal}</h3>
        <p>${recipe.strCategory}</p>
      `;

      container.appendChild(div);
    });
  } else {
    container.innerHTML = "<p>No recipes found</p>";
  }
}