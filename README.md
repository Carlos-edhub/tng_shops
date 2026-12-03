# TNG Shops 🛍️

Tienda online de **perfumes originales** (Lattafa, Armaf, Afnan, Rasasi, Maison Alhambra y más) con enfoque en fragancias orientales. Construida con React + Vite.

## ✨ Características

- 🏠 Página de inicio con hero, carrusel destacados y testimonios
- 🛒 Tienda con filtros por colección y búsqueda
- 👤 Categorías (Hombre, Mujer, Unisex)
- 📦 Ficha de producto con galería, pirámide olfativa y barra de intensidad
- 🛍️ Carrito de compra con persistencia (Context API)
- 📝 Blog con artículos
- ⭐ Programa de fidelidad
- 🌙 Modo oscuro
- 📱 Diseño responsive
- 🔍 SEO básico (meta tags, Open Graph, JSON-LD)

## 🚀 Puesta en marcha

### Requisitos
- Node.js 18+
- npm

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/Carlos-edhub/tng_shops.git
cd tng_shops

# 2. Instalar dependencias
npm install

# 3. Crear el archivo .env a partir del ejemplo
copy .env.example .env
```

### Comandos

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo en `http://localhost:3000` |
| `npm run build` | Genera la build de producción en `dist/` |
| `npm run preview` | Previsualiza la build de producción |

## 🗂️ Estructura del proyecto

```
├── public/                 # Archivos estáticos (imágenes, manifest)
│   └── images/productos/   # Imágenes por producto (bottle, box, notes)
├── src/
│   ├── components/         # Componentes React
│   ├── context/            # Contextos (Carrito, Toasts)
│   ├── data/               # Datos (productos, colecciones, blog)
│   ├── hooks/              # Hooks personalizados (useWhatsApp)
│   ├── pages/              # Páginas/rutas
│   └── styles/             # CSS modularizado
├── scripts/                # Utilidades de desarrollo
├── index.html
└── vite.config.js
```

## 🔑 Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_WHATSAPP_PHONE` | Número de WhatsApp para pedidos (con código de país) |
| `VITE_SITE_URL` | URL pública del sitio |

## 📦 Stack

- **React 19** + **Vite 8**
- **react-router-dom 7** (enrutado)
- **framer-motion** (animaciones)
- **react-helmet-async** (gestión de SEO)

## 🌐 Repositorio

- GitHub: [Carlos-edhub/tng_shops](https://github.com/Carlos-edhub/tng_shops)
- Web: [tngshops.com](https://tngshops.com)

## 📝 Notas

- Los productos actuales están en `src/data/products.js`
- Las imágenes de producto se organizan en subcarpetas por producto (`bottle.png`, `box.png`, `notes.png`)
