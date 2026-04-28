import React, { useState } from "react";
function RecipeBook() {
  const [recipes, setRecipes] = useState([]);
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const addRecipe = () => {
    if (!name || !ingredients) return;

    const newRecipe = {
      id: Date.now(),
      name,
      ingredients
    };

    setRecipes([...recipes, newRecipe]);
    setName("");
    setIngredients("");
  };
  const deleteRecipe = (id) => {
    setRecipes(recipes.filter((r) => r.id !== id));
  };

  return (
    <div>
      <h2>Add Recipe</h2>

      <input
        type="text"
        placeholder="Recipe Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br /><br />

      <input
        type="text"
        placeholder="Ingredients"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      /><br /><br />

      <button onClick={addRecipe}>Add Recipe</button>

      <h2>All Recipes</h2>

      {recipes.length === 0 && <p>No recipes added</p>}

      {recipes.map((recipe) => (
        <div key={recipe.id} style={{ marginTop: "10px", border: "1px solid #ccc", padding: "10px" }}>
          <h3>{recipe.name}</h3>
          <p>{recipe.ingredients}</p>
          <button onClick={() => deleteRecipe(recipe.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default RecipeBook;