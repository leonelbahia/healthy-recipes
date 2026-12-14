# Healthy Recipes

MVP inicial de Healthy Recipes: una interfaz web para explorar ideas de comidas a partir de los ingredientes disponibles, el tiempo y las restricciones indicadas en cada consulta.

## Ejecutar localmente

No requiere dependencias ni compilación. Abrí `index.html` en un navegador o serví la carpeta con cualquier servidor estático local.

## Acceso de demostración

- Usuario: `admin`
- Contraseña: `admin`

**Importante:** el acceso es temporal y se valida en JavaScript del lado del cliente. No es autenticación segura y no debe proteger datos reales.

## Estado de esta versión

- Pantalla de acceso temporal.
- Formulario para almuerzo/cena, ingredientes, tiempo y restricciones por consulta.
- Resultados de ejemplo para probar el recorrido de usuario.
- Diseño adaptable a móviles y escritorio.

La generación de recetas con Gemini todavía no está conectada. Las tarjetas actuales son datos ilustrativos y no validan alergias ni restricciones.

## Próximos pasos técnicos

La integración con Gemini debe implementarse desde un backend. La clave debe guardarse como variable de entorno `GEMINI_API_KEY`, nunca en el navegador, en el repositorio ni en archivos versionados. `.env.example` contiene solamente nombres de variables y `.gitignore` excluye archivos `.env`.

## Stack

HTML, CSS y JavaScript vanilla.

## Licencia

MIT.
