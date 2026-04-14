# Reporte Técnico de Automatización
## Challenge QA Engineer – Playwright + TypeScript

**Proyecto:** challenge-automation-mlc  
**Tecnología Principal:** Playwright + TypeScript  
**Responsable:** MLC  
**Estado De Ejecución:** Pruebas Ejecutadas Satisfactoriamente En Ambiente Local

---

## 1. Objetivo

El objetivo de este proyecto fue automatizar las pruebas solicitadas en el challenge técnico utilizando **Playwright + TypeScript**, cubriendo pruebas de API y pruebas web, con una estructura preparada para múltiples ambientes y con manejo seguro de claves secretas.

El alcance funcional automatizado incluye:

- **Validación** del endpoint `GET https://pokeapi.co/api/v2/pokemon/{id or name}`.
- **Validación** del endpoint `POST https://jsonplaceholder.typicode.com/posts`.
- **Validación Web** de páginas de Wikipedia por nombre de Pokémon.
- **Lectura Directa** de datos desde archivo Excel.
- **Soporte** para ejecución en ambientes **QA** y **CERT**.
- **Generación** de evidencias en caso de fallo.

---

## 2. Alcance Del Proyecto

El proyecto fue desarrollado con una estructura separada por configuración, fixtures, utilitarios y suites de prueba. La automatización contempla:

- **Carpeta `data/`** para el archivo Excel con los datos de entrada.
- **Carpeta `src/config/`** para configuración de ambientes.
- **Carpeta `src/fixtures/`** para fixtures personalizados.
- **Carpeta `src/utils/`** para lectura del archivo XLSX.
- **Carpeta `tests/api/`** para pruebas API.
- **Carpeta `tests/web/`** para pruebas web.
- **Carpeta `images/`** para almacenar las imágenes descargadas desde Wikipedia.

También se configuró Playwright para generar:

- **Reporte HTML**.
- **Trace** en caso de fallo.
- **Video** en caso de fallo.
- **Screenshots** durante la ejecución.

---

## 3. Arquitectura Técnica Implementada

### 3.1 Manejo De Ambientes

La solución contempla dos ambientes:

- **QA**
- **CERT**

La selección del ambiente se realiza mediante la variable `TEST_ENV`, consumida desde los scripts del `package.json`.

Scripts definidos:

- `npm run test:qa`
- `npm run test:cert`
- `npm run test:headed`
- `npm run report`

El valor de la clave secreta no se almacena en el código fuente, sino en archivos de entorno separados:

- `.env.qa`
- `.env.cert`

Esto permite ejecutar exactamente los mismos tests en ambos ambientes, cambiando únicamente la configuración cargada.

---

### 3.2 Manejo Seguro De La Clave Secreta

Se implementó un fixture personalizado en `src/fixtures/base-test.ts` para cumplir con el requerimiento de:

1. **Tomar** la clave del ambiente activo.
2. **Generar** su hash mediante **SHA-256**.
3. **Realizar** `console.log` del valor encriptado antes de cada test.
4. **Ejecutar** el test.
5. **Registrar** fecha y hora de finalización.

Este enfoque cumple con el requerimiento de no usar `beforeEach` para este comportamiento y mantiene la clave fuera del código fuente.

---

### 3.3 Lectura De Datos Desde Excel

La lectura del archivo `Datos-pruebas.xlsx` se implementó mediante `xlsx` en `src/utils/xlsx-reader.ts`.

La solución:

- **Lee** directamente el archivo XLSX.
- **Toma** la primera hoja disponible.
- **Transforma** las filas a una estructura tipada.
- **Normaliza** `id`, `name` y `abilities`.
- **Valida** que cada fila tenga datos mínimos válidos.

De esta forma, los datos del challenge se leen directamente desde Excel, sin reemplazar el origen por un archivo alterno.

---

## 4. Configuración De Playwright

El archivo `playwright.config.ts` fue configurado con los siguientes criterios:

- **Directorio De Pruebas:** `./tests`
- **Ejecución No Paralela:** `fullyParallel: false`
- **Timeout General:** 30 segundos
- **Reporter:** Consola + HTML
- **Carpeta De Salida:** `test-results`
- **Ejecución Headless** por defecto
- **Trace En Fallo:** `retain-on-failure`
- **Video En Fallo:** `retain-on-failure`
- **Screenshot En Fallo:** `on`
- **Timeouts De Acción Y Navegación:** 15 segundos

La configuración fue pensada para asegurar trazabilidad de errores y facilidad de análisis en caso de incidentes.

---

## 5. Datos De Prueba Utilizados

El proyecto utiliza como fuente de datos el archivo:

`data/Datos-pruebas.xlsx`

Según la configuración documentada en el repo, los casos considerados para la parte de Pokémon corresponden a:

- **Bulbasaur**
- **Pikachu**
- **Snorlax**

Estos datos fueron reutilizados tanto en pruebas API GET como en pruebas web.

---

## 6. Pruebas Implementadas

## 6.1 API – GET Pokémon

**Endpoint Probado:**  
`GET https://pokeapi.co/api/v2/pokemon/{id or name}`

### Cobertura Implementada

Para cada fila del Excel se ejecutan dos variantes del mismo caso:

- **Búsqueda Por `id`**
- **Búsqueda Por `name`**

Tomando 3 registros del Excel, esto genera:

- **6 Pruebas Positivas**

Además, se agregaron 2 casos negativos:

- **Consulta Con ID Inválido** (`99999`)
- **Consulta Con Nombre Inválido** (`notapokemon`)

### Total De Pruebas GET Pokémon

- **8 Pruebas**

### Validaciones Realizadas

En los casos positivos se validó:

- **Código De Respuesta** `200`.
- **Tiempo De Respuesta** menor a `10_000 ms`.
- **Header `content-type`** con `application/json`.
- **Coincidencia Del `id`**.
- **Coincidencia Del `name`**.
- **Coincidencia De `abilities`** con lo esperado en Excel.

En los casos negativos se validó:

- **Código De Respuesta** `404`.

---

## 6.2 API – POST Posts

**Endpoint Probado:**  
`POST https://jsonplaceholder.typicode.com/posts`

### Casos Implementados

Se desarrollaron 3 pruebas:

1. **Creación Estándar De Post**
2. **Body Vacío**
3. **Payload Sin `userId`**

### Total De Pruebas POST

- **3 Pruebas**

### Validaciones Realizadas

En el caso estándar se validó:

- **Código De Respuesta** `201`.
- **Header `content-type`** con `application/json`.
- **Coincidencia De `title`**.
- **Coincidencia De `body`**.
- **Coincidencia De `userId`**.
- **Presencia De `id`** en la respuesta.

En los casos alternativos se validó:

- **Código De Respuesta** `201`.
- **Presencia De `id`**.
- **Coincidencia Del `title` enviado** en el caso sin `userId`.

---

## 6.3 Web – Wikipedia Pokémon

**Flujo Probado:**  
`https://en.wikipedia.org/wiki/{pokemonName}`

### Casos Implementados

Se ejecuta una prueba por cada Pokémon leído desde el Excel:

- **Bulbasaur**
- **Pikachu**
- **Snorlax**

### Total De Pruebas Web

- **3 Pruebas**

### Validaciones Realizadas

En cada caso se validó:

- **Navegación** a la página correspondiente.
- **Coincidencia Del Título** de la página con el nombre del Pokémon.
- **Coincidencia Del Encabezado Principal** (`#firstHeading`).
- **Visibilidad Del Caption** de la infobox.
- **Obtención Y Log** del texto correspondiente al artista.
- **Localización De La Imagen Principal**.
- **Descarga De La Imagen**.
- **Validación** de que la respuesta de la imagen sea exitosa.
- **Validación Del `content-type`** como imagen.
- **Guardado Del Archivo** en la carpeta `images/`.
- **Validación** de que el archivo exista.
- **Validación De Tamaño** mayor a 0.
- **Validación De Tamaño** menor a `500000` bytes.

---

## 7. Resumen Cuantitativo De Cobertura

### Distribución De Tests

| Área | Cantidad |
|---|---:|
| API GET Pokémon | 8 |
| API POST Posts | 3 |
| Web Wikipedia | 3 |
| **Total** | **14** |

### Resultado De Ejecución

Con base en la ejecución validada localmente:

- **Tests Ejecutados:** 14
- **Tests Aprobados:** 14
- **Tests Fallidos:** 0

---

## 8. Evidencias Y Trazabilidad

La solución fue preparada para dejar evidencia suficiente en caso de incidentes.

### Evidencias Configuradas

- **Console Logs**
  - **Hash SHA-256** de la clave secreta antes de cada test.
  - **Fecha Y Hora De Finalización** por test.
  - **Nombre Del Artista** en la prueba web.

- **Evidencias Automáticas De Playwright**
  - **Screenshot**
  - **Video**
  - **Trace**

- **Artefactos Funcionales**
  - **Imágenes Descargadas** en `images/`.
  - **Reporte HTML** de Playwright.
  - **Salida Técnica** en `test-results/`.

### Ubicaciones Relevantes

- `images/` → Imágenes descargadas.
- `test-results/` → Artefactos de fallo.
- `playwright-report/` → Reporte HTML.

---

## 9. Ejecución Del Proyecto

### Instalación

```bash
npm install
npx playwright install
```

### Ejecución En QA

```bash
npm run test:qa
```

### Ejecución En CERT

```bash
npm run test:cert
```

### Ejecución Visual

```bash
npm run test:headed
```

### Apertura Del Reporte HTML

```bash
npm run report
```

---

## 10. Buenas Prácticas Aplicadas

Durante la implementación se aplicaron las siguientes buenas prácticas:

- **Separación Clara** entre configuración, utilitarios, fixtures y tests.
- **Reutilización De Código** para evitar duplicidad.
- **Parametrización De Datos** desde Excel.
- **Soporte Para Múltiples Ambientes**.
- **Uso De Variables De Entorno** para secretos.
- **Uso De Fixture** para lógica transversal obligatoria.
- **Validaciones Funcionales Y Técnicas** en API y web.
- **Generación De Evidencia** para facilitar análisis posterior.
- **Comandos De Ejecución Documentados** en `README.md`.

---

## 11. Conclusiones Técnicas

1. Se implementó una solución de automatización funcional y organizada en **Playwright + TypeScript**, alineada con los requerimientos principales del challenge.
2. La solución soporta **QA** y **CERT** sin duplicar suites, reutilizando la misma base de pruebas con configuración por ambiente.
3. La lectura del archivo Excel se resolvió de forma directa, manteniendo el archivo como fuente real de datos.
4. Se cubrieron tanto pruebas de API como pruebas web, incluyendo validaciones positivas y algunos escenarios negativos.
5. El proyecto quedó preparado para análisis de fallos mediante logs, screenshots, videos y traces.
6. Según la ejecución local reportada, la suite corrió exitosamente y los tests implementados pasaron de forma satisfactoria.

---

## 12. Recomendaciones De Mejora Futura

Como evolución del proyecto, podrían incorporarse las siguientes mejoras:

- **Reporter Adicional** en formato JUnit o JSON.
- **Tags O Projects** en Playwright para separar suites por tipo.
- **Manejo Más Robusto De Selectores Web** ante cambios visuales.
- **Validaciones Más Profundas De Esquema JSON** en API.
- **Pipeline CI** para ejecución automática en GitHub Actions.
- **Estrategia De Retries Selectivos** para pruebas web susceptibles a variaciones externas.

---

## 13. Cierre

El proyecto `challenge-automation-mlc` cumple el objetivo de automatizar los escenarios solicitados en el challenge con una solución técnica mantenible, reutilizable y preparada para ejecución por ambiente, dejando además trazabilidad suficiente para análisis funcional y técnico.