const $ = (selector) => document.querySelector(selector);
const loginView = $("#loginView");
const appView = $("#appView");

$("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const username = $("#username").value.trim();
  const password = $("#password").value;
  if (username === "admin" && password === "admin") {
    $("#loginError").textContent = "";
    loginView.classList.add("hidden");
    appView.classList.remove("hidden");
    $("#ingredients").focus();
  } else {
    $("#loginError").textContent = "Usuario o contraseña incorrectos. Probá con admin / admin.";
  }
});

$("#logoutButton").addEventListener("click", () => {
  appView.classList.add("hidden");
  loginView.classList.remove("hidden");
  $("#loginForm").reset();
  $("#loginError").textContent = "";
});

$("#time").addEventListener("input", (event) => {
  $("#timeOutput").textContent = event.target.value + " minutos";
});

$("#newSearchButton").addEventListener("click", () => {
  $("#resultsSection").classList.add("hidden");
  $("#generationStatus").textContent = "";
  $("#ingredients").focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderIngredientList(items) {
  return (Array.isArray(items) ? items : []).map((item) => {
    if (typeof item === "string") return "<li>" + escapeHTML(item) + "</li>";
    return "<li>" + escapeHTML(item.name || "Ingrediente") +
      (item.quantity ? " — " + escapeHTML(item.quantity) : "") +
      (item.optional ? " (opcional)" : "") + "</li>";
  }).join("");
}

function renderRecipes(recipes, safetyNotice) {
  $("#resultsGrid").innerHTML = recipes.map((recipe) => {
    const total = Number(recipe.prepMinutes || 0) + Number(recipe.cookMinutes || 0);
    const available = renderIngredientList(recipe.availableIngredients);
    const additional = renderIngredientList(recipe.additionalIngredients);
    const steps = (Array.isArray(recipe.steps) ? recipe.steps : [])
      .map((step) => "<li>" + escapeHTML(step) + "</li>").join("");
    return '<article class="recipe-card">' +
      '<div class="recipe-emoji">🥗</div>' +
      "<h3>" + escapeHTML(recipe.name) + "</h3>" +
      "<p>" + escapeHTML(recipe.description || "") + "</p>" +
      '<div class="recipe-meta"><span>◷ ' + (total || "—") + ' min</span><span>♧ ' +
      escapeHTML(recipe.servings || 2) + ' porciones</span></div>' +
      "<details open><summary>Ver ingredientes y preparación</summary>" +
      "<p><b>Ingredientes que tenés:</b></p><ul>" + available + "</ul>" +
      "<p><b>Para sumar:</b></p><ul>" + (additional || "<li>No se indican adicionales</li>") + "</ul>" +
      "<p><b>Preparación:</b></p><ol>" + steps + "</ol>" +
      (recipe.restrictionNote ? "<p><b>Restricciones:</b> " + escapeHTML(recipe.restrictionNote) + "</p>" : "") +
      "</details></article>";
  }).join("");
  $("#demoDisclaimer").textContent = safetyNotice ||
    "Recetas generadas con IA. Revisá ingredientes y cantidades antes de cocinar.";
}

$("#recipeForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const ingredients = $("#ingredients").value.trim();
  if (!ingredients) return;

  const button = $("#generateButton");
  const original = button.innerHTML;
  const status = $("#generationStatus");
  button.disabled = true;
  button.textContent = "Consultando a Gemini…";
  status.textContent = "Estamos preparando tus recetas. Puede tardar unos segundos.";
  status.classList.remove("error-message");
  $("#resultsSection").classList.add("hidden");

  const meal = document.querySelector('input[name="meal"]:checked')?.value || "Almuerzo";
  try {
    const response = await fetch("/.netlify/functions/generate-recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        meal,
        ingredients,
        time: Number($("#time").value),
        restrictions: $("#restrictions").value.trim()
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "No se pudieron generar las recetas.");
    if (!Array.isArray(result.recipes) || result.recipes.length === 0) {
      throw new Error("Gemini no devolvió recetas. Probá con otros ingredientes.");
    }
    renderRecipes(result.recipes, result.safetyNotice);
    status.textContent = "";
    $("#resultsSection").classList.remove("hidden");
    $("#resultsSection").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    status.textContent = error.message || "Ocurrió un error. Intentá nuevamente.";
    status.classList.add("error-message");
  } finally {
    button.disabled = false;
    button.innerHTML = original;
  }
});
