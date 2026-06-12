# Aurora Market — E-commerce Full Stack

Proyecto de e-commerce con frontend en **Next.js + TailwindCSS** (animaciones CSS) y backend en **Node.js + Express + MongoDB**.

## Estructura

```
ecommerce-project/
├── frontend/   → Next.js 14 (App Router), TailwindCSS, animaciones CSS
└── backend/    → Express + MongoDB (Mongoose), JWT Auth
```

## Funcionalidades

- Catálogo de productos con búsqueda y filtro por categoría
- Carrito de compras persistente (localStorage) con drawer animado
- Autenticación (registro / login) con JWT
- Checkout y creación de órdenes
- Historial de pedidos del usuario
- Panel de administración: CRUD de productos y gestión de estados de pedidos
- Animaciones CSS: fade-in/up escalonado en grids, hover en tarjetas, drawer deslizante, transiciones de botones

## Cómo correr el proyecto


- **Backend**: Render / Railway (con MongoDB Atlas como base de datos)
- **Frontend**: Vercel (configura `NEXT_PUBLIC_API_URL` apuntando a la URL del backend desplegado)

## Stack técnico

| Capa       | Tecnología                                  |
|------------|----------------------------------------------|
| Frontend   | Next.js 14 (App Router), React 18, TailwindCSS |
| Animaciones| CSS / Tailwind keyframes (sin librerías externas) |
| Backend    | Node.js, Express                              |
| Base de datos | MongoDB + Mongoose                         |
| Auth       | JWT + bcrypt                                  |
| Estado     | Context API (Auth y Carrito) + localStorage   |
