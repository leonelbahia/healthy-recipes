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
  $("#ingredients").focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Datos ilustrativos para validar el flujo visual. No representan una respuesta de Gemini.
const demoRecipes = [
  {name:"Bowl tibio de arroz y vegetales",emoji:"🥗",description:"Un plato colorido, rendidor y fácil de adaptar a lo que haya en la heladera.",prep:10,cook:15,servings:2,available:["Arroz","Tomate","Zanahoria"],missing:["Limón (opcional)"],steps:["Cociná el arroz hasta que esté tierno.","Cortá los vegetales en cubos o tiras.","Salteá la zanahoria y el tomate con un poco de aceite.","Serví sobre el arroz y condimentá a gusto."]},
  {name:"Tortilla dorada de vegetales",emoji:"🍳",description:"Una opción rápida, sencilla y perfecta para aprovechar verduras sueltas.",prep:10,cook:12,servings:2,available:["Huevos","Cebolla","Zanahoria"],missing:["Perejil (opcional)"],steps:["Rallá o cortá finamente los vegetales.","Saltealos hasta que estén tiernos.","Batí los huevos, mezclá con los vegetales y condimentá.","Cociná en sartén a fuego bajo de ambos lados."]},
  {name:"Salteado express de arroz",emoji:"🥘",description:"Una comida práctica de una sola sartén, lista en pocos minutos.",prep:8,cook:12,servings:2,available:["Arroz","Cebolla","Zanahoria"],missing:["Salsa de soja (opcional)"],steps:["Usá arroz ya cocido o preparalo según el envase.","Salteá la cebolla y la zanahoria en una sartén.","Sumá el arroz y mezclá durante unos minutos.","Ajustá los condimentos y serví caliente."]}
];

function renderRecipes(ingredients, restrictions) {
  const normalized = ingredients.toLowerCase();
  const cards = demoRecipes.map((recipe) => {
    const matches = recipe.available.filter(item => normalized.includes(item.toLowerCase()));
    return {...recipe, matches};
  }).sort((a,b) => b.matches.length - a.matches.length);
  $("#resultsGrid").innerHTML = cards.map((recipe,index) => `
    <article class="recipe-card">
      <div class="recipe-emoji">${recipe.emoji}</div>
      <h3>${recipe.name}</h3>
      <p>${recipe.description}</p>
      <div class="recipe-meta"><span>◷ ${recipe.prep + recipe.cook} min</span><span>♧ ${recipe.servings} porciones</span></div>
      <span class="tag">${recipe.matches.length} ingredientes que tenés</span>
      <span class="tag">${recipe.missing.length} sugerencia opcional</span>
      <details><summary>Ver ingredientes y preparación</summary>
        <p><b>Disponibles:</b> ${recipe.available.join(", ")}</p>
        <p><b>Para sumar:</b> ${recipe.missing.join(", ")}</p>
        <p><b>Preparación:</b></p><ol>${recipe.steps.map(step=>`<li>${step}</li>`).join("")}</ol>
        <p><b>Restricciones indicadas:</b> ${restrictions || "No se indicaron"}.</p>
        <p>Esta tarjeta es ilustrativa. La compatibilidad alimentaria no fue verificada.</p>
      </details>
    </article>`).join("");
}

$("#recipeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const ingredients = $("#ingredients").value.trim();
  if (!ingredients) return;
  const button = $("#generateButton");
  const original = button.innerHTML;
  button.disabled = true;
  button.textContent = "Preparando ideas…";
  window.setTimeout(() => {
    renderRecipes(ingredients, $("#restrictions").value.trim());
    $("#resultsSection").classList.remove("hidden");
    button.disabled = false;
    button.innerHTML = original;
    $("#resultsSection").scrollIntoView({behavior:"smooth",block:"start"});
  }, 450);
});