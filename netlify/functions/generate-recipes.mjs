const MODEL = Netlify.env.get("GEMINI_MODEL") || "gemini-3.1-flash-lite";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

export default async (request) => {
  if (request.method !== "POST") return json({ error: "Método no permitido." }, 405);

  const apiKey = Netlify.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    console.error("Falta GEMINI_API_KEY en las variables de entorno.");
    return json({ error: "La integración con Gemini no está configurada en el servidor." }, 500);
  }

  let input;
  try { input = await request.json(); }
  catch { return json({ error: "La solicitud no contiene un JSON válido." }, 400); }

  const ingredients = typeof input.ingredients === "string" ? input.ingredients.trim() : "";
  const meal = typeof input.meal === "string" ? input.meal.trim() : "Almuerzo";
  const restrictions = typeof input.restrictions === "string" ? input.restrictions.trim() : "";
  const time = Number(input.time);

  if (!ingredients || ingredients.length > 1200) return json({ error: "Indicá tus ingredientes (máximo 1200 caracteres)." }, 400);
  if (!Number.isFinite(time) || time < 10 || time > 180) return json({ error: "El tiempo debe estar entre 10 y 180 minutos." }, 400);
  if (restrictions.length > 600) return json({ error: "Las restricciones no pueden superar los 600 caracteres." }, 400);

  const prompt = [
    "Actuá como asistente culinario y generá exactamente 3 recetas realistas en español rioplatense.",
    "Comida: " + meal,
    "Ingredientes disponibles: " + ingredients,
    "Tiempo máximo aproximado: " + time + " minutos",
    "Restricciones y preferencias: " + (restrictions || "Ninguna"),
    "Priorizá ingredientes disponibles. Podés incluir pocos ingredientes adicionales y debés distinguirlos de los disponibles. Respetá las preferencias indicadas.",
    "No afirmes que una receta es segura para una alergia: si hay alergias o restricciones médicas, aclarar que se deben verificar etiquetas, contaminación cruzada y preparación. No afirmes propiedades médicas ni nutricionales.",
    'Devolvé SOLO un objeto JSON con esta estructura: {"recipes":[{"name":"Nombre","description":"Descripción breve","prepMinutes":10,"cookMinutes":15,"servings":2,"availableIngredients":[{"name":"ingrediente","quantity":"cantidad"}],"additionalIngredients":[{"name":"ingrediente","quantity":"cantidad","optional":false}],"steps":["Paso 1","Paso 2"],"restrictionNote":"Nota de compatibilidad o verificación"}]}',
    "No incluyas Markdown ni texto fuera del JSON."
  ].join("\n");

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(MODEL) + ":generateContent?key=" + encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.7 }
        }),
        signal: AbortSignal.timeout(50000)
      }
    );

    const payload = await response.json();
    if (!response.ok) {
      console.error("Gemini API error:", response.status, payload?.error?.message || "Unknown error");
      const message = response.status === 429
        ? "Gemini alcanzó el límite de solicitudes. Esperá un momento e intentá de nuevo."
        : response.status === 401 || response.status === 403
          ? "Gemini rechazó la clave o no tiene permisos. Revisá la API KEY en Netlify."
          : "No pudimos generar recetas con Gemini. Intentá nuevamente.";
      return json({ error: message }, response.status === 429 ? 429 : 502);
    }

    const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("");
    if (!text) {
      console.error("Gemini returned no text:", JSON.stringify(payload).slice(0, 1500));
      return json({ error: "Gemini no devolvió recetas. Probá nuevamente." }, 502);
    }

    let result;
    try { result = JSON.parse(text); }
    catch {
      console.error("Gemini returned invalid JSON:", text.slice(0, 1000));
      return json({ error: "La respuesta de Gemini no tuvo el formato esperado. Probá otra vez." }, 502);
    }

    const recipes = Array.isArray(result.recipes) ? result.recipes.slice(0, 3) : [];
    const cleanRecipes = recipes.filter((recipe) =>
      recipe && typeof recipe.name === "string" &&
      Array.isArray(recipe.availableIngredients) &&
      Array.isArray(recipe.additionalIngredients) &&
      Array.isArray(recipe.steps)
    );
    if (!cleanRecipes.length) return json({ error: "Gemini no encontró recetas en un formato válido. Probá con otros ingredientes." }, 502);

    return json({
      recipes: cleanRecipes,
      safetyNotice: restrictions
        ? "La IA puede cometer errores. Si indicás alergias o restricciones médicas, verificá cada ingrediente, etiqueta y posible contaminación cruzada antes de cocinar."
        : ""
    });
  } catch (error) {
    console.error("Recipe generation failed:", error);
    return json({ error: "No pudimos conectar con Gemini. Revisá tu conexión e intentá nuevamente." }, 502);
  }
};
