# Palabras encadenadas

Juego web de palabras encadenadas creado con React, TypeScript y Vite. 

## Requisitos basicos

- Node.js `20.19+` o `22.12+`.
- npm.
- Conexión a Internet para validar las palabras mediante la API configurada.

Comprueba las versiones instaladas:

```bash
node --version
npm --version
```

## Instalación y configuración

Desde la carpeta raíz del proyecto, luego de clonarlo, instala las dependencias:

```bash
npm install
```

Crea tu archivo `.env` a mano o usando terminal :

```powershell
Copy-Item .env.example .env
```

En macOS o Linux, puedes usar:

```bash
cp .env.example .env
```

El `.env` debe estar en la raíz y contener la URL base de validación:

```env
VITE_WORD_API_URL=https://word-api-pied.vercel.app/api/validate
```

## Iniciar con 

```bash
npm run dev
```


