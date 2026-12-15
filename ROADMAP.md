# ROADMAP — Healthy Recipes

## Ahora

- [x] Crear la interfaz inicial en HTML, CSS y JavaScript vanilla.
- [x] Implementar pantalla de acceso temporal de demostración (`admin / admin`).
- [x] Crear formulario para tipo de comida, ingredientes, tiempo y restricciones por consulta.
- [x] Mostrar tres tarjetas de recetas ilustrativas para probar la experiencia.
- [x] Adaptar la interfaz a escritorio y dispositivos móviles.
- [x] Preparar archivos de configuración sin exponer secretos (`.env.example` y `.gitignore`).
- [x] Publicar el MVP estático en Netlify con despliegue continuo desde GitHub (`main`).
- [ ] Implementar backend para generar recetas con Gemini 3.1 Flash-Lite.
- [ ] Configurar `GEMINI_API_KEY` como variable de entorno segura en el entorno de ejecución.
- [ ] Definir y probar el contrato JSON de las recetas generadas.
- [ ] Implementar validaciones deterministas de restricciones antes de mostrar resultados.
- [ ] Reemplazar el acceso de demostración por autenticación real antes de cualquier uso con datos personales.

## Después

- [ ] Mejorar identificación de ingredientes disponibles, faltantes imprescindibles y opcionales.
- [ ] Añadir sustituciones compatibles con las restricciones.
- [ ] Incorporar estados de carga, errores y reintentos de generación.
- [ ] Añadir pruebas automatizadas de interfaz, API y validaciones.
- [ ] Evaluar persistencia de recetas favoritas (sin guardar restricciones por defecto).

## Hecho

- [x] Definir el PRD inicial y el alcance del MVP.
- [x] Decidir que las restricciones se ingresan en cada consulta y no se guardan entre búsquedas.
- [x] Elegir Gemini 3.1 Flash-Lite para las primeras pruebas.
- [x] Establecer que la API KEY nunca se publica en GitHub.
