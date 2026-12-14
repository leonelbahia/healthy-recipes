# PRD — Healthy Recipes (HR)

<!-- Qué vas a construir y para quién. Frases cortas alcanzan. Lo que todavía no sepas, dejalo vacío. -->

## Problema

Es difícil encontrar recetas de cocina simples que se adapten a los ingredientes disponibles, al tiempo de preparación y a las restricciones alimenticias de cada persona.

## Quién la usa

Personas que buscan resolver qué preparar para el almuerzo o la cena, teniendo en cuenta los ingredientes disponibles y sus necesidades alimenticias.

## Qué tiene que lograr

Ofrecer tres recetas personalizadas, generadas mediante inteligencia artificial, que aprovechen los ingredientes disponibles y respeten las restricciones alimenticias indicadas por el usuario.

La aplicación debe facilitar la decisión de qué cocinar e informar si es necesario comprar ingredientes adicionales.

## Cómo se usa

El usuario indica en cada consulta:

- Si busca una receta para almuerzo o cena.
- Los ingredientes que tiene disponibles.
- El tiempo máximo disponible para cocinar.
- Las restricciones alimenticias que deben aplicarse a esa consulta.

La aplicación utiliza esos datos para generar tres propuestas de recetas mediante inteligencia artificial. Antes de mostrar los resultados, valida que las propuestas respeten las restricciones indicadas.

Cada receta debe incluir sus tiempos de preparación y cocción, ingredientes disponibles y faltantes, instrucciones y una explicación breve de su compatibilidad con las restricciones.

## Generación de recetas

Las recetas se generan mediante inteligencia artificial a partir de los datos ingresados en la consulta.

La aplicación debe ofrecer tres alternativas diferentes y completas, ordenadas por relevancia.

La IA genera las propuestas, pero no debe ser la única responsable de validar las restricciones alimenticias.

## Gestión de ingredientes

El criterio de recomendación es flexible: no es obligatorio que el usuario tenga todos los ingredientes de una receta.

Cada receta debe identificar claramente:

- Ingredientes disponibles.
- Ingredientes faltantes imprescindibles.
- Ingredientes opcionales.
- Posibles sustituciones, cuando sean adecuadas.

Se debe priorizar el aprovechamiento de los ingredientes disponibles y minimizar las compras adicionales.

Las sustituciones no deben contradecir las restricciones alimenticias indicadas por el usuario.

## Restricciones alimenticias

Las restricciones se ingresan en cada consulta y se aplican a todas las recetas generadas para esa búsqueda.

Se deben contemplar:

- Alergias alimentarias.
- Intolerancias.
- Tipos de alimentación (vegetariana, vegana, etc.).
- Ingredientes que el usuario evita.
- Preferencias alimenticias.

Las alergias y restricciones estrictas deben tratarse como reglas obligatorias y validarse antes de mostrar los resultados.

La aplicación no debe asumir que una restricción indicada en una consulta también aplica a consultas posteriores.

Cuando no sea posible verificar la compatibilidad de un ingrediente o producto, debe advertirse al usuario y no garantizar que la receta es segura. En particular, no se debe asegurar la ausencia de contaminación cruzada si no hay información suficiente.

## Resultados

La aplicación debe mostrar tres recetas ordenadas por relevancia. Si no encuentra tres recetas compatibles, debe mostrar solamente las que hayan superado la validación; nunca debe completar la cantidad con recetas incompatibles.

Cada receta debe incluir:

- Nombre y descripción breve.
- Ingredientes y cantidades.
- Tiempo de preparación.
- Tiempo de cocción y tiempo total.
- Porciones.
- Ingredientes disponibles.
- Ingredientes faltantes y opcionales.
- Instrucciones paso a paso.
- Explicación breve de compatibilidad con las restricciones indicadas.

## Criterios de ordenamiento

Las recetas deben priorizarse considerando:

1. Cumplimiento de las restricciones alimenticias.
2. Cantidad de ingredientes disponibles.
3. Cantidad de ingredientes adicionales necesarios.
4. Tiempo total de preparación.
5. Facilidad de elaboración.
6. Variedad entre las alternativas.

El incumplimiento de una restricción estricta invalida una receta, independientemente de su puntuación en los demás criterios.

## Qué queda afuera

- Calcular cantidad de proteínas.
- Calcular información nutricional completa.
- Planificación semanal de comidas.
- Lista de compras automática.
- Seguimiento de calorías.
- Perfiles de usuario y almacenamiento persistente de restricciones.

## Decisiones

- Las recetas se generan mediante inteligencia artificial.
- Se muestran tres alternativas por consulta.
- Se permite recomendar recetas con ingredientes faltantes.
- Se identifican ingredientes disponibles, faltantes imprescindibles y opcionales.
- Las restricciones alimenticias se ingresan en cada consulta.
- Las restricciones no se almacenan para consultas futuras.
- Las restricciones estrictas tienen prioridad sobre la coincidencia de ingredientes, el tiempo y la variedad.
- Las recetas deben validarse antes de mostrarse.

## Preguntas abiertas

- ¿Qué proveedor o modelo de IA se utilizará?
- ¿Cómo se implementará la validación de alergias e ingredientes?
- ¿Se permitirá reemplazar ingredientes automáticamente?
- ¿Cómo se gestionarán los ingredientes de marcas comerciales y sus posibles trazas de alérgenos?
