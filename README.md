# Challenge Automation MLC

Proyecto de automatización de pruebas desarrollado con Playwright + TypeScript.

## Requisitos previos

- [Node.js](https://nodejs.org) v18 o superior
- [Git](https://git-scm.com)

## Instalación

1. Clonar el repositorio:
```bash
   git clone https://github.com/TU_USUARIO/challenge-automation-mlc.git
   cd challenge-automation-mlc
```

2. Instalar dependencias:
```bash
   npm install
```

3. Instalar navegadores de Playwright:
```bash
   npx playwright install
```

4. Crear los archivos de ambiente con las claves secretas:
```bash
   # Ambiente QA
   echo SECRET_KEY=TU_CLAVE_QA > .env.qa

   # Ambiente CERT
   echo SECRET_KEY=TU_CLAVE_CERT > .env.cert
```

## Estructura del proyecto

    challenge-automation-mlc
    ├── data/                  # Archivo Excel con datos de prueba
    ├── images/                # Imágenes descargadas en los tests web
    ├── src/
    │   ├── config/            # Configuración de ambientes
    │   ├── fixtures/          # Fixtures personalizados de Playwright
    │   └── utils/             # Utilidades (lector de Excel)
    ├── tests/
    │   ├── api/               # Pruebas de API
    │   └── web/               # Pruebas web
    ├── .env.example           # Ejemplo de variables de entorno
    ├── playwright.config.ts   # Configuración de Playwright
    └── README.md

## Ejecución de tests

### Ambiente QA
```bash
npm run test:qa
```

### Ambiente CERT
```bash
npm run test:cert
```

### Modo visual (abre el navegador)
```bash
npm run test:headed
```

## Reporte de resultados

Después de ejecutar los tests, genera y abre el reporte HTML con:

```bash
npm run report
```

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `SECRET_KEY` | Clave secreta del ambiente correspondiente |

Las claves secretas nunca se suben al repositorio. Están listadas en `.gitignore`.

## Tests incluidos

| Test | Tipo | Descripción |
|------|------|-------------|
| GET pokemon por ID y nombre | API | Valida la PokeAPI para bulbasaur, pikachu y snorlax |
| POST posts | API | Valida creación de post en jsonplaceholder |
| Wikipedia por pokémon | Web | Valida título, artista e imagen de cada pokémon |

## Evidencias de fallos

En caso de fallo, Playwright genera automáticamente:
- 📸 Captura de pantalla en `test-results/`
- 🎥 Video de la ejecución en `test-results/`
- 🔍 Trace file para análisis en `test-results/`

Para ver el trace de un test fallido:
```bash
npx playwright show-trace test-results/nombre-del-test/trace.zip
```