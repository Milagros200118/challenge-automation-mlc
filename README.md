# Challenge Automation - MLC

Repositorio correspondiente a la parte de **automation** del challenge para la posición de **QA Engineer**.

## Objetivo

Automatizar las pruebas solicitadas en el challenge utilizando **Playwright + TypeScript**, cubriendo:

- **Prueba API**
  - `GET https://pokeapi.co/api/v2/pokemon/{id or name}`
  - `POST https://jsonplaceholder.typicode.com/posts`
- **Prueba Web**
  - `https://en.wikipedia.org/wiki/{pokemonName}`

Además, el proyecto contempla:

- Manejo de múltiples ambientes (**QA** y **CERT**)
- Lectura directa del archivo `Datos-pruebas.xlsx`
- Uso de **fixtures** para loguear la clave secreta encriptada antes de cada test
- Generación de evidencias ante fallos
- Reporte HTML de ejecución

---

## Tecnologías utilizadas

- **Node.js**
- **Playwright**
- **TypeScript**
- **xlsx**
- **dotenv**

---

## Estructura del proyecto

```text
challenge-automation-mlc
├─ data
│  └─ Datos-pruebas.xlsx
├─ images
│  └─ .gitkeep
├─ src
│  ├─ config
│  │  └─ env.ts
│  ├─ fixtures
│  │  └─ base-test.ts
│  └─ utils
│     └─ xlsx-reader.ts
├─ tests
│  ├─ api
│  │  ├─ pokemon.spec.ts
│  │  └─ posts.spec.ts
│  └─ web
│     └─ pokemon-wiki.spec.ts
├─ .env.example
├─ .gitignore
├─ package.json
├─ playwright.config.ts
└─ README.md
```

---

## Requisitos previos

Antes de ejecutar el proyecto, debes tener instalado:

- **Node.js** versión LTS
- **npm**
- **Git**

### Verificar instalación

```bash
node -v
npm -v
git --version
```

---

## Clonar el repositorio

```bash
git clone https://github.com/Milagros200118/challenge-automation-mlc.git
cd challenge-automation-mlc
```

---

## Instalación del proyecto

Instalar dependencias:

```bash
npm install
```

Instalar navegadores de Playwright:

```bash
npx playwright install
```

---

## Configuración de ambientes

El challenge solicita contemplar múltiples ambientes y que la clave secreta **no quede visible en código**, sino cargada desde archivo de entorno. 

Por eso este proyecto utiliza dos archivos de entorno:

- `.env.qa`
- `.env.cert`

### 1. Crear archivo para QA

Crea un archivo llamado `.env.qa` en la raíz del proyecto con este contenido:

```env
SECRET_KEY=7b5880f7-a781-4b39-9ceb-f8e3bfbce32d
```

### 2. Crear archivo para CERT

Crea un archivo llamado `.env.cert` en la raíz del proyecto con este contenido:

```env
SECRET_KEY=8ca330f7-a781-4b39-9ceb-f8e3bf51366a
```

### 3. Archivo de ejemplo

El proyecto incluye `.env.example` como referencia:

```env
SECRET_KEY=replace_me
```

> **Importante:** los archivos `.env.qa` y `.env.cert` no deben subirse al repositorio.

---

## Comportamiento esperado de la clave secreta

Antes de cada test, el proyecto:

1. Toma la clave secreta del ambiente seleccionado
2. Genera su hash usando **SHA-256**
3. Realiza un `console.log` del valor encriptado
4. Ejecuta el test
5. Loguea fecha y hora de finalización

Esto se implementa mediante **fixture**, tal como solicita el challenge, y no con `beforeEach`. 

---

## Archivo de datos

El proyecto lee directamente el archivo:

```text
data/Datos-pruebas.xlsx
```

Sin convertirlo previamente a otro formato para evitar la lectura, cumpliendo con lo pedido en el challenge. 

---

## Ejecución de pruebas

### Ejecutar todos los tests en ambiente QA

```bash
npm run test:qa
```

### Ejecutar todos los tests en ambiente CERT

```bash
npm run test:cert
```

### Ejecutar los tests en modo visible

```bash
npm run test:headed
```

---

## Ver reporte HTML

Después de ejecutar los tests, puedes abrir el reporte con:

```bash
npm run report
```

Esto abrirá el reporte HTML generado por Playwright con el detalle de los resultados.

---

## Scripts disponibles

Los scripts definidos en `package.json` son:

```json
"scripts": {
  "test:qa": "cross-env TEST_ENV=qa playwright test",
  "test:cert": "cross-env TEST_ENV=cert playwright test",
  "test:headed": "cross-env TEST_ENV=qa playwright test --headed",
  "report": "playwright show-report"
}
```

---

## Cobertura de pruebas implementada

### 1. API - Pokémon GET

Se automatiza el endpoint:

```http
GET https://pokeapi.co/api/v2/pokemon/{id or name}
```

Se realizan pruebas utilizando tanto:

- el **id**
- el **name**

tomados desde el Excel.

Validaciones implementadas:

- Código de respuesta esperado
- Contenido de tipo JSON
- Validación de `id`
- Validación de `name`
- Validación de `abilities`
- Tiempo de respuesta menor a 10 segundos

---

### 2. API - Posts POST

Se automatiza el endpoint:

```http
POST https://jsonplaceholder.typicode.com/posts
```

Validaciones implementadas:

- Código de respuesta esperado
- Contenido de tipo JSON
- Validación de los campos enviados
- Validación de `id` en la respuesta

---

### 3. Web - Wikipedia Pokémon

Se automatiza el flujo:

```text
https://en.wikipedia.org/wiki/{pokemonName}
```

Validaciones implementadas:

- Título de la página
- Encabezado principal
- Log de quién realizó el dibujo
- Descarga de la imagen
- Guardado de la imagen en la carpeta `images`
- Validación de tipo de archivo
- Validación de peso menor a `500000` bytes

---

## Evidencias en caso de fallo

El challenge solicita generar logs, capturas y/o grabaciones que ayuden a analizar una falla. 

Este proyecto deja configuradas las siguientes evidencias en Playwright:

- **screenshot** al fallar
- **video** al fallar
- **trace** al fallar

Estas evidencias se generan automáticamente según la configuración de `playwright.config.ts`.

---

## Configuración relevante de Playwright

El archivo `playwright.config.ts` incluye:

- Reporter tipo `html`
- Screenshots en fallo
- Video en fallo
- Trace en fallo
- Timeouts de navegación y acciones

---

## Carpeta de imágenes descargadas

Las imágenes descargadas durante la prueba web se guardan en:

```text
images/
```

---

## Flujo recomendado de ejecución

### Paso 1
Instalar dependencias:

```bash
npm install
```

### Paso 2
Instalar navegadores:

```bash
npx playwright install
```

### Paso 3
Crear `.env.qa`

### Paso 4
Crear `.env.cert`

### Paso 5
Ejecutar pruebas en QA:

```bash
npm run test:qa
```

### Paso 6
Ejecutar pruebas en CERT:

```bash
npm run test:cert
```

### Paso 7
Abrir el reporte:

```bash
npm run report
```

---

## Resultado esperado

Después de ejecutar los tests, deberías contar con:

- Resultados en consola
- Reporte HTML de Playwright
- Imágenes descargadas en `images/`
- Capturas, video y trace si hubo fallos

---

## Notas importantes

- Los mismos tests se ejecutan en **QA** y **CERT**; solo cambia el archivo de entorno utilizado.
- La clave secreta nunca se expone en el código fuente.
- El hash SHA-256 se loguea antes de cada test mediante fixture.
- El archivo Excel se lee directamente desde `data/Datos-pruebas.xlsx`.
- El proyecto está preparado para crecer manteniendo una estructura separada por configuración, fixtures, utilitarios y tests.

---

## Autor

Desarrollado por **MLC** como parte del challenge técnico para la posición de **QA Engineer**.