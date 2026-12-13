# Databricks Data Engineer Professional — Academia y simulador (v3.5)

Curso y campus de estudio en español, basado en la **guía oficial Databricks Certified Data Engineer Professional del 9 de octubre de 2026**. No oficial ni afiliado a Databricks.

## Abrir el campus

https://thehavoc10.github.io/databricks-data-engineer-professional-simulator/

Si la dirección aún no responde, activa **Settings → Pages → Build and deployment → GitHub Actions** y revisa el flujo en **Actions**.

## Qué incluye esta versión

- **45 lecciones** individuales que cubren los objetivos enumerados de las **9 áreas oficiales**.
- Cada lección: fundamento, tres explicaciones técnicas, decisiones de producción, código, limitaciones, situación razonada con respuesta oculta, errores frecuentes, enlaces y notas.
- **8 masterclasses** de profundización (Auto Loader, AUTO CDC/SCD2, streaming, CDF, joins y ventanas, Spark UI, ABAC y bundles), con secuencias y diagnósticos.
- **16 laboratorios ampliados** con requisitos, preparación, código de ejecución, comprobaciones, resultados esperados y advertencias.
- Temario resumido anterior, buscador, tablas de referencia, glosario de 57 conceptos, comparaciones con Fabric y plan de 10 semanas.
- Progreso por objetivo (pendiente, en estudio, dominado), marcadores, notas, cronómetro, tema claro/oscuro y diseño para móvil.
- Importación/exportación de progreso JSON. Al actualizar, se mantiene la clave original de `localStorage`.
- **Simulador Professional v3.5:** 337 registros en seis bancos: 60 originales revisadas, 45 avanzadas, 25 de refuerzo, 67 del primer PDF, 70 del segundo y 70 del tercero. Selector adicional «Preguntas de examen» con las 207 de los tres documentos.

## Simulador Professional v3.5 — 337 preguntas

[**Abrir simulador interactivo**](https://thehavoc10.github.io/databricks-data-engineer-professional-simulator/#/simulator)

| Banco | Preguntas | Procedencia | Estado |
|---|---:|---|---|
| Originales 2026 · revisadas | 60 | 60 escenarios originales reescritos con código, logs, SQL/PySpark, CLI y troubleshooting; explicaciones en español | Actualizadas y revisadas editorialmente |
| Avanzadas nuevas | 45 | Escenarios originales de dificultad elevada inspirados en la documentación oficial | Enunciados originales, con distractores razonados |
| Refuerzo de diciembre | 25 | Preguntas nuevas, no copiadas, para entrenar los matices que aparecen en el segundo PDF | Originales con distractores razonados y enlace a documentación |
| PDF compañero 1 | 67 | Transcripción estructurada del primer documento aportado | **Respuestas del documento, con 7 advertencias técnicas** |
| PDF compañero 2 | 70 | Transcripción del segundo documento, manteniendo opciones, enunciados, respuesta y explicaciones | **Respuestas del documento, con 9 advertencias técnicas** |
| PDF examen 3 | 70 | Documento corregido aportado el 13/12/2026 | Respuestas propuestas, 10 múltiples y 9 matices técnicos |
| **Total de preguntas únicas** | **337** | | |

Además quedan separadas las **196 preguntas históricas de 2025** de [kengio](quiz/INVENTARIO.md), bajo licencia MIT.

### Lo que permite hacer

- Modo **estudio** por banco o bloque, con corrección inmediata, explicaciones, marcadores y notas de progreso. Incluye «Preguntas de examen · 207», que mezcla **solo los tres PDF** y permite leerlas todas.
- Modo **examen** sin respuestas visibles hasta finalizar, seleccionando **hasta 60 preguntas / 120 minutos** o **todas las preguntas del banco elegido** (2 minutos por pregunta). Si eliges «Preguntas de examen» y «Todas», serán 207 preguntas / 414 minutos.
- Selección múltiple con 4 o 5 opciones. Hay **54 preguntas de dos respuestas correctas**: 15 en el banco original revisado, 7 del PDF anterior, 10 del segundo PDF, 7 en el banco avanzado y 5 en el refuerzo. No se concede acierto parcial: deben coincidir todas las letras.
- Corrección por bloque, enlaces directos a las lecciones, historial local, mosaico de preguntas, tema claro/oscuro y diseño móvil.
- Atajos A–E / 1–5 para elegir, Enter para comprobar durante estudio, flechas para navegar y F para marcar.

### Revisión del banco original (diciembre de 2026)

Las 60 primeras preguntas se han reescrito **sin copiar el cuestionario aportado**: se mantuvieron sus identificadores y los 45 objetivos del blueprint, pero se sustituyeron los escenarios genéricos por casos de nivel Professional con fragmentos técnicos y distractores más cercanos en dificultad a los ejemplos estudiados.

- Enunciados y alternativas **en inglés**, como el formato de práctica aportado, con explicaciones **en español**.
- **60 escenarios con evidencia técnica** (fragmentos de SQL/PySpark/YAML, logs, configuración o API).
- **15 preguntas de seleccionar dos opciones**, incluidas 5 alternativas y corrección de coincidencia exacta.
- **45 preguntas de respuesta única** con soluciones distribuidas entre A/B/C/D (12/11/11/11) para reducir patrones predecibles.
- Requisitos y restricciones más específicos: orden de eventos, retención, permisos UC, jobs run-as, condiciones de error, ventanas ROWS/RANGE, coste y rendimiento.
- Los textos son originales y se apoyan en documentación pública; **no son transcripciones verificadas del examen**. No todos los fragmentos se han probado en entornos con cada feature habilitada.

### Segundo PDF aportado (3 de diciembre de 2026)

Se han importado literalmente (salvo saltos de línea de maquetación) **las 70 preguntas del archivo `databricks_70_preguntas.pdf`**, incluidas **10 preguntas con dos respuestas correctas**. Se encuentra disponible en [quiz/examen-2026-70.json](quiz/examen-2026-70.json), identificadores **EX2-001 a EX2-070**.

La fuente es un documento aportado por el usuario y atribuido por un examinado a preguntas vistas en el examen. No se ha comprobado una publicación oficial de Databricks ni se certifica que las claves sean respuestas oficiales. **Los enunciados, opciones y explicaciones se han mantenido como en el PDF** (con normalización de saltos de línea). Las respuestas originales del documento se conservan; las advertencias de revisión aparecen aparte, no se han modificado silenciosamente.

Hay **9 advertencias de revisión**: números 8 (borrados CDC y eventos tardíos), 17 (VACUUM con retención cero), 20 (AQE y shuffle), 42 (conexión federada), 49 (helper y errores), 55 (texto descolocado por maquetación), 58 (grants para máscara), 67 (en el propio PDF la alternativa B es la continuación tipográfica de A) y 68 (historial compartido para CDF). Para la pregunta 67 se ha conservado la opción B exactamente como se presenta, aun estando mal maquetada.

Se puede seleccionar «**Preguntas de examen**» para practicar **solo los 207 enunciados de los tres PDF**, o mezclar las 337 preguntas únicas con «Combinado». Las 25 preguntas de refuerzo sintéticas creadas a partir de conceptos del segundo documento siguen en el banco **Refuerzo sintético**, separadas de los PDF.

**Nota de publicación:** el repositorio de GitHub es público y ahora contiene también las preguntas del segundo PDF, porque el usuario solicitó integrarlas literalmente en el simulador compartido. El repositorio no incluye el binario PDF original.

### Integridad y límites de las preguntas del PDF anterior

El PDF original contiene **70 números**. Se importaron las **67 preguntas con escenario, opciones y clave propuesta completos**. Se excluyeron los números **9** (no disponible), **19** (faltaba contexto del enunciado) y **64** (opciones/respuesta incompletas). El archivo importado está en [quiz/pdf-aportado.json](quiz/pdf-aportado.json).

**No hemos tratado el PDF como una fuente oficial de preguntas del examen.** Sus enunciados, opciones y respuestas se conservaron sin rellenar huecos ni alterar respuestas silenciosamente. Se identificaron **7 preguntas que requieren comprobación técnica prioritaria** (5, 16, 27, 30, 44, 49 y 63). El simulador muestra esas advertencias antes de aprender de la explicación. El examen real podría tener preguntas distintas y algunas claves del PDF podrían ser incorrectas.

Los datos del PDF se han incluido en este **repositorio público** a petición del usuario. Si se requiere restringir su circulación, deberán retirarse del repositorio y del historial publicado; el cuestionario original derivado de documentación es una alternativa de distribución.

El estado se guarda en `localStorage` con la clave existente `de-pro-original-exam-v1`; tras la revisión se **reinicia únicamente el progreso anterior de las preguntas OF-001 a OF-060**, porque sus enunciados y respuestas han cambiado. Se conserva el progreso de PDF/AV y los resultados antiguos permanecen identificados como versión previa. No se sincroniza entre dispositivos. El porcentaje del simulador es orientativo y **no representa una nota oficial de aprobado**.

### Validaciones automatizadas

El workflow de GitHub Pages ejecuta `quiz/validate_questions.py` para los 60 escenarios (45 objetivos, 15 multi y código en todos) y `quiz/validate_all.py` para los 337 registros, las 54 preguntas de selección múltiple y las 7 alertas de revisión del PDF. También comprueba la sintaxis del motor JavaScript antes de publicar.

### Estructura nueva

```text
quiz/original/01.json ... 09.json    60 preguntas completamente reescritas (v3.1)
quiz/advanced/01.json ... 03.json    45 preguntas avanzadas anteriores
quiz/advanced/04.json ... 05.json    25 preguntas originales de refuerzo
quiz/pdf-aportado.json               67 preguntas del primer PDF
quiz/examen-2026-70.json             70 preguntas del segundo PDF
quiz/simulator-v3.js                 Motor con selección múltiple, 6 bancos y selector de 207 preguntas de examen
quiz/original.css                    Estilos del simulador
quiz/validate_all.py                 QA de preguntas en CI
```

## Bancos históricos — archivo independiente

La ruta [Bancos históricos](https://thehavoc10.github.io/databricks-data-engineer-professional-simulator/#/archive) conserva los tres bancos comunitarios con licencia MIT: **73 prácticas + 63 simulacro 1 + 60 simulacro 2 = 196 candidatas**. Están detalladas en [INVENTARIO.md](quiz/INVENTARIO.md) y su [plan de revisión](quiz/PLAN-REVISION.md). Material basado en blueprint 2025, **no validado** como simulacro actual y con cuatro incidencias bloqueadas. Aviso copyright original en [LICENCIA-FUENTE-MIT.txt](quiz/LICENCIA-FUENTE-MIT.txt).

## Cómo estudiar

1. Abre **Academia completa** en el menú y selecciona la lección de la sección deseada.
2. Lee los mecanismos, copia y adapta el código en Databricks; revisa qué funcionalidades exige el entorno.
3. Resuelve el **caso razonado** antes de expandir su explicación.
4. Completa el laboratorio enlazado, guarda observaciones y marca el objetivo como dominado solo cuando puedas justificarlo sin ayuda.
5. Consulta **Estadísticas** para seguir el avance y haz una copia JSON cuando cambies de dispositivo.

Los ejemplos no se ejecutan desde GitHub Pages. Son didácticos: **algunos son scripts adaptables, otros son definiciones parciales o pseudocódigo expresamente señalado**. Conectores, system tables, métricas ABAC, triggers y Lakeflow pueden requerir permisos, nube/edición, runtimes o funcionalidades no disponibles en Free Edition.

## Estructura

```text
index.html                    Entrada de la aplicación
content.js                    Temario, objetivos, glosario y mapa de labs
app.js                        Rutas, estado local y acciones
styles.css                    Estilos generales
favicon.svg                   Icono
academy/01.js ... 09.js       45 lecciones en nueve archivos
academy/academy-ui.js         Renderizado de lecciones y navegación
academy/masterclass.js           Profundizaciones de ocho temas prioritarios
academy/academy.css           Presentación responsive de Academia
academy/labs-a.js             Laboratorios L01 a L08
academy/labs-b.js             Laboratorios L09 a L16
quiz/original/01.json ... 09.json 60 preguntas originales por área
quiz/simulator-v3.js          Modos estudio/examen, corrección y multiselección
quiz/original.css             Diseño responsive del simulador
quiz/candidatos/*.json        196 preguntas históricas atribuidas
quiz/questions.js             Visor de preguntas históricas
.github/workflows/publish.yml Deploy automático de Pages
```

## GitHub Pages

El flujo `.github/workflows/publish.yml` se ejecuta al hacer push a `main` en HTML/JS/CSS/Academia y también manualmente. Publica el directorio `_site` y valida lecciones, nueve archivos de preguntas originales y los tres bancos históricos. En la configuración de Pages, utiliza **GitHub Actions** (no es necesario el ZIP). No necesita npm, Vite, backend ni API keys.

## Desarrollo local

```bash
python -m http.server 8000
```

Abre http://localhost:8000/ desde la raíz del repositorio.

## Privacidad y límites

El progreso, las notas y los marcadores se guardan en `localStorage` de **ese navegador y origen**, sin sincronización. Exporta un JSON desde Estadísticas antes de borrar datos o cambiar de equipo. Los ejemplos deben validarse en tu entorno; el proyecto no garantiza comportamientos homogéneos entre todas las nubes, versiones de Runtime y modalidades de compute.

## Referencias

- [Guía oficial del examen, octubre 2026](https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Professional-Exam-Guide-9-Oct-2026.pdf)
- [Databricks Docs](https://docs.databricks.com/)
- [Databricks Data Engineer Professional](https://www.databricks.com/learn/certification/data-engineer-professional)

## Próximas mejoras

- Revisión técnica continua a medida que cambian las funcionalidades de Databricks y la guía del examen.
- Más preguntas originales, especialmente código de Lakeflow, Lakeflow Connect, Iceberg, ABAC y troubleshooting.
- Estadísticas por objetivo y exportación/importación específica del historial del simulador.

### Examen 3 (13/12/2026)
70 preguntas importadas del PDF corregido, identificadores EX3-001 a EX3-070. Se conserva el solucionario y los matices del documento, sin validación técnica adicional. Disponible individualmente y en los bancos conjunto y combinado. El total de 337 registros no implica ausencia de preguntas de contenido repetido.

### Explicaciones de distractores (v3.5, 13/12/2026)
Las 207 preguntas de los tres exámenes incluyen 621 justificaciones individuales en español (una por cada alternativa incorrecta). Las 70 del Examen 3 incluyen también explicación de la solución. Se conservan los enunciados, opciones y matices originales. Se corrigió PDF-049 de C a D por contradicción con EX2-014 y EX3-063: Lakeflow puede utilizar complete mode cuando un único flujo escribe en la streaming table y la consulta no admite append. Se conserva originalAnswer y originalExplanation. Fuente: https://docs.databricks.com/aws/en/ldp/concepts/flows. Las justificaciones son editoriales; no equivalen a una clave oficial ni a una prueba individual de cada alternativa en un workspace. El validador CI exige ahora una explicación para cada distractor de los seis bancos.
