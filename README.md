# 🚀 React + Vite (JavaScript + SWC) — Guía de Instalación y Explicación del Proyecto Base

Este documento explica **cómo instalar React + Vite** usando JavaScript + SWC, detalla la estructura de archivos generada y analiza el código inicial (`App.jsx`), incluyendo el funcionamiento del **hook `useState`**.

---

## Requisitos

- **Node.js LTS** (actualmente `20.19.0` o superior compatible)  
  Usar LTS evita problemas de compatibilidad como `EBADENGINE` que ocurre si Vite requiere una versión distinta.
- Verificar versión instalada:
  ```bash
  node -v
  npm -v
  ```
- Si usas **nvm** para gestionar versiones de Node:
  ```bash
  nvm install 20.19.0   # Instala versión LTS recomendada
  nvm use 20.19.0       # Cambia a esa versión
  ```

📌 Guías oficiales para instalar **nvm**:

- Linux/Mac: [https://github.com/nvm-sh/nvm](https://github.com/nvm-sh/nvm)
- Windows: [https://github.com/coreybutler/nvm-windows](https://github.com/coreybutler/nvm-windows)

---

## Instalación de React + Vite (JavaScript + SWC)

**Crear proyecto en carpeta nueva**:

```bash
npm create vite@latest
# Project name: mi-react-app
# Framework: React
# Variant: JavaScript + SWC
cd mi-react-app
npm install
npm run dev
```

**Crear proyecto en carpeta actual**:

```bash
npm create vite@latest .
npm install
npm run dev
```

Vite te mostrará una URL (típicamente http://localhost:5173). Ábrela en el navegador.

### ¿Qué es “JavaScript + SWC” en Vite?

- SWC es un compilador/transpilador escrito en Rust (muy rápido) que reemplaza a Babel para transformar tu JS/TS y JSX.
- En Vite lo verás como el plugin @vitejs/plugin-react-swc.

### ¿Cuándo elegir “JavaScript” solo vs “JavaScript + SWC”?

- **JavaScript + SWC** (recomendado hoy):
  - Compila/transforma tu código con **SWC** (en Rust, muy rápido).
  - Ideal si **no** necesitas plugins específicos de Babel.
  - Mejor tiempo de arranque y build.
- **JavaScript (Babel)**:
  - Úsalo sólo si necesitas **plugins de Babel** poco comunes o cadenas de transformación heredadas que no soporta SWC.
  - Menos veloz en general.

---

## Archivos principales generados

### 📂 `src/`

- **`App.jsx`** → Componente principal de la aplicación.
- **`App.css`** → Estilos asociados a `App.jsx`.
- **`main.jsx`** → Punto de entrada que monta la app en el DOM.
- **`index.css`** → Estilos globales.
- **`assets/`** → Carpeta para imágenes, íconos, etc.

### 📂 Raíz del proyecto

- **`index.html`** → HTML base con `<div id="root"></div>`.
- **`package.json`** → Dependencias y scripts del proyecto.
- **`vite.config.js`** → Configuración de Vite.
- **`eslint.config.js`** (opcional) → Configuración de ESLint.
- **`package-lock.json`** → Registro de versiones exactas instaladas.
- **`README.md`** → Documentación inicial.
- **`.gitignore`** → Archivos/carpetas ignorados por Git.

---

## Código inicial (`App.jsx`)

```jsx
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
```

---

## 5️⃣ Explicación del hook `useState`

- **`useState(valorInicial)`**: Hook que crea un **estado** en el componente.
- Devuelve un **array** de dos elementos:
  1. El valor actual del estado (`count`).
  2. La función para actualizarlo (`setCount`).
- Cada vez que se llama a la función de actualización, **React vuelve a renderizar el componente** con el nuevo valor.

📌 Ejemplo:

```jsx
const [count, setCount] = useState(0);

// Leer el valor:
console.log(count);

// Actualizar el valor:
setCount(count + 1);
```

---

## Diagramas Mermaid — Ciclo de `useState`

### **Secuencia de un click que cambia el estado**

```mermaid
sequenceDiagram
    autonumber
    participant U as Usuario
    participant B as <button onClick>
    participant C as App (componente)
    participant R as React (reconciler)
    participant D as DOM

    U->>B: Click
    B->>C: setCount(prev => prev + 1)
    C->>R: Programa actualización de estado
    R->>C: Llama a App() con el nuevo state
    C-->>R: Devuelve JSX actualizado
    R->>D: Reconcilia y actualiza sólo nodos necesarios
    D-->>U: UI muestra "count is N+1"
```

### **Flujo general del hook**

```mermaid
flowchart TD
    A[Render inicial] -->|Click| B[Handler onClick]
    B --> C[setCount]
    C --> D[React marca actualización]
    D --> E[Re-render de App]
    E --> F[Comparar Virtual DOM]
    F --> G[Actualizar DOM real]
    G --> H[UI actualizada]
```

### **Mapa mental del hook**

```mermaid
mindmap
  root((useState))
    Inicialización
      valor inicial
      devuelve [state, setState]
    Lectura
      se usa en render
    Actualización
      setState(nuevo) / setState(prev => ...)
      asincrónica
      puede agrupar múltiples sets
    Re-render
      React vuelve a ejecutar el componente
      reconcilia y pinta cambios mínimos
```

---

## Conceptos clave

- **State (estado)**: Datos que cambian durante la vida del componente.
- **Hook**: Función especial que permite a componentes funcionales usar características de React (ej. estado, efectos).
- **HMR (Hot Module Replacement)**: Vite reemplaza el código en tiempo real sin recargar toda la página, manteniendo el estado.

---

## Anexos prácticos

### Scripts útiles

En `package.json` verás:

- `dev`: servidor de desarrollo
- `build`: compila producción
- `preview`: sirve el build localmente

Ejecuta desde la terminal:

```bash
npm run dev      # desarrollo
npm run build    # genera /dist
npm run preview  # vista previa de /dist
```

---

### Añadir ESLint y Prettier (opcional pero recomendado)

Instalación:

```bash
# ESLint con config recomendada para React
npm i -D eslint @eslint/js eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-react-refresh

# Prettier
npm i -D prettier eslint-config-prettier
```

¿Para qué sirven?

- **eslint**: Linter base que analiza tu código y reporta errores/estilo.
- **@eslint/js**: Conjunto de reglas oficiales por defecto para JavaScript.
- **eslint-plugin-react**: Reglas específicas para componentes y JSX.
- **eslint-plugin-react-hooks**: Reglas que aseguran el uso correcto de hooks (`useState`, `useEffect`, etc.).
- **eslint-plugin-react-refresh**: Integra reglas para un HMR más estable en React durante el desarrollo con Vite.
- **prettier**: Formateador de código (estilo consistente y automático).
- **eslint-config-prettier**: Desactiva reglas de ESLint que chocan con Prettier (para que no se peleen).

Configurar rápidamente:

- Crea un **`.eslintrc`** básico o usa **“ESLint: Create ESLint configuration”** en VS Code.
- Para Prettier, añade `"prettier"` al final de `extends` en `.eslintrc` **o** crea un **`.prettierrc`** con tus preferencias.

Ejemplo mínimo `.eslintrc`:

```json
{
  "languageOptions": { "ecmaVersion": "latest", "sourceType": "module" },
  "plugins": ["react", "react-hooks"],
  "rules": {
    "react/react-in-jsx-scope": "off"
  },
  "extends": [
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "eslint:recommended",
    "prettier"
  ]
}
```

Ejemplo mínimo `.prettierrc` (opcional):

```json
{
  "singleQuote": true,
  "semi": false
}
```

---

### Variables de entorno (cuando te toque)

Crea un archivo `.env` con **claves públicas** que empiecen con `VITE_`:

```ini
VITE_API_URL=https://api.midominio.com
```

Úsalas en el código:

```js
const url = import.meta.env.VITE_API_URL;
```

> Nota: Sólo las variables que empiezan con `VITE_` quedan expuestas al frontend en tiempo de build.

---

### Problemas típicos y soluciones rápidas

**Puerto ocupado**: cambia el puerto en `vite.config.js`:

```js
// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  server: { port: 5174 },
});
```

**Node antiguo**: actualiza Node si Vite falla al iniciar (Vite 5 requiere Node 18+).  
Sugerencia: usar **Node LTS** (por ejemplo `20.19.0`) con `nvm use 20.19.0`.

**Rutas relativas mal resueltas**: usa imports absolutos con `jsconfig.json`:

```json
{
  "compilerOptions": { "baseUrl": "src" }
}
```

Luego:

```js
import Button from "components/Button.jsx"; // en vez de ../../components/Button.jsx
```

---

### Diferencia de comandos al crear el proyecto

- **Con punto (`.`)**:

  ```bash
  npm create vite@latest .
  ```

  **Diferencia clave**: el punto significa **crear el proyecto en la carpeta actual**.

- **Sin punto**:
  ```bash
  npm create vite@latest
  ```
  Vite te pedirá un nombre y creará **una carpeta nueva** con ese nombre.

**¿`npm init` antes?**  
No es necesario. `create-vite` ya genera el `package.json` y toda la estructura. (Usar `npm init` sería redundante).

---

## 📦 Explicando el `package.json`

El archivo `package.json` es el corazón de cualquier proyecto con Node.js y define tanto la información del proyecto como las dependencias y scripts disponibles.

---

### 1️⃣ `"scripts"`

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "eslint .",
  "preview": "vite preview"
}
```

Estos son atajos para comandos que ejecutas con `npm run`:

- **`npm run dev`** → Inicia el servidor de desarrollo con Vite.
- **`npm run build`** → Compila el proyecto para producción en la carpeta `/dist`.
- **`npm run lint`** → Ejecuta ESLint para analizar el código y encontrar errores o problemas de estilo.
- **`npm run preview`** → Sirve localmente el build de producción para pruebas.

💡 Aunque no veas `"vite"` en `dependencies`, está en **`devDependencies`**.  
Las herramientas que instalas ahí están disponibles en `node_modules/.bin/`, y `npm run` las puede ejecutar directamente.

---

### 2️⃣ `"dependencies"` vs `"devDependencies"`

- **`dependencies`**: Paquetes que necesita tu aplicación **en producción**.  
  Ejemplo:

  ```json
  "dependencies": {
    "react": "^19.1.1",
    "react-dom": "^19.1.1"
  }
  ```

  - `"react"` y `"react-dom"` se usan en el navegador para renderizar tu aplicación.

- **`devDependencies`**: Paquetes usados **solo durante el desarrollo** o compilación.  
  Ejemplo:

  ```json
  "devDependencies": {
    "vite": "^7.1.0",
    "eslint": "^9.33.0",
    "prettier": "^3.6.2"
  }
  ```

  - `vite` para levantar el servidor y compilar.
  - `eslint` y `prettier` para revisar y dar formato al código.

📌 **Regla práctica**:

> Si tu código no compila o no corre en producción sin ese paquete → va en `dependencies`.  
> Si solo lo usas mientras desarrollas → va en `devDependencies`.

---

### 3️⃣ El símbolo `^` en las versiones

Ejemplo:

```json
"react": "^19.1.1"
```

- **`^` (caret)** significa:  
  “Acepta cualquier versión **compatible** que no cambie el primer número no cero”.
- Con **`^19.1.1`**, npm instalará:
  - Desde **19.1.1** hasta **<20.0.0**.

Esto permite actualizaciones menores y parches automáticamente, evitando romper cambios mayores.

---

### 4️⃣ Otros símbolos comunes en versiones

| Símbolo     | Significado               | Ejemplo si declaras `"1.2.3"`         |
| ----------- | ------------------------- | ------------------------------------- |
| **^**       | Cambios menores y parches | 1.2.3 → 1.9.9 pero no 2.0.0           |
| **~**       | Solo parches              | 1.2.3 → 1.2.9 pero no 1.3.0           |
| _(ninguno)_ | Versión fija exacta       | Solo 1.2.3                            |
| **\***      | Cualquier versión         | Cualquier disponible (no recomendado) |

---
