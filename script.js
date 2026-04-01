const container = document.getElementById("recipesContainer");

function searchRecipes() {
    const query = document.getElementById("searchInput").value;

    container.innerHTML = "Loading...";

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        .then(response => response.json())
        .then(data => {
            container.innerHTML = "";

            if (!data.meals) {
                container.innerHTML = "No recipes found";
                return;
            }

            data.meals.forEach(meal => {
                const div = document.createElement("div");
                div.classList.add("recipe");

                div.innerHTML = `
                    <h3>${meal.strMeal}</h3>
                    <img src="${meal.strMealThumb}" />
                `;

                container.appendChild(div);
            });
        })
        .catch(error => {
            console.log(error);
            container.innerHTML = "Error loading recipes";
        });
}