<div align="center">

# 🛍️ Teslo Shop (`Teslo Style`)

**Aplicación web de comercio electrónico de ropa y accesorios minimalistas, construida con React 19, TypeScript, Vite y Tailwind CSS v4.**

![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-8.5-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-base--lyra-000000?style=for-the-badge&logo=shadcnui&logoColor=white)

</div>

---

> [!NOTE]
> **Estado del proyecto:** En desarrollo inicial. Actualmente cuenta con la arquitectura base modular por dominios (`shop`, `admin`, `auth`), el sistema de rutas configurado, el tema visual con Tailwind CSS v4 + shadcn/ui y los componentes principales de la tienda (`Header`, `Jumbotron` y `Footer`).

---

## ✨ Características actuales

### 🛒 Módulo de Tienda (`shop`)
- **Header adaptable y fijo (`CustomHeader`)**: Barra superior *sticky* con efecto `backdrop-blur`, menú móvil, navegación por categorías (*Camisetas*, *Sudaderas*, *Chaquetas*, *Accesorios*), campo de búsqueda de productos e ícono de bolsa de compras con insignia de contador.
- **Sección Hero (`CustomJumbotron`)**: Banner principal reutilizable con título dinámico, subtítulo personalizable y tipografía `Montserrat Alternates`.
- **Pie de página (`CustomFooter`)**: Diseño en 4 columnas (*Marca*, *Productos*, *Ayuda* y *Empresa*) con copyright de año dinámico.

### 🧭 Enrutamiento y Arquitectura Modular
- **Separación por dominios**: Código organizado en módulos independientes para tienda (`src/shop`), panel administrativo (`src/admin`) y autenticación (`src/auth`).
- **Carga diferida (*Lazy Loading*)**: La vista `DashboardPage` del panel administrativo se carga de forma perezosa mediante `React.lazy`.
- **Alias de importación**: Configurado el alias `@/` hacia `./src` tanto en Vite como en `components.json`.

### 🎨 Sistema de Diseño y UI
- **Tailwind CSS v4 + CSS Variables**: Paleta de colores con soporte para modo claro y oscuro (`oklch`) en [`src/TesloShopApp.css`](src/TesloShopApp.css).
- **Componentes Base UI / shadcn**: Configurado con estilo `base-lyra` sobre `@base-ui/react` (`Button`, `Input`) e iconografía con `lucide-react` y `@phosphor-icons/react`.
- **Tipografías integradas**: `Geist Variable`, `JetBrains Mono Variable` (vía `@fontsource-variable`) y `Montserrat Alternates`.
- **React Compiler habilitado**: Configurado con `babel-plugin-react-compiler` en [`vite.config.ts`](vite.config.ts).

---

## 🗺️ Mapa de Rutas

Definido en [`src/app-router.tsx`](src/app-router.tsx):

| Ruta | Módulo | Layout | Página / Estado |
| :--- | :--- | :--- | :--- |
| `/` | Tienda | `ShopLayout` | `HomePage` *(estructura base)* |
| `/product` | Tienda | `ShopLayout` | `ProductPage` *(estructura base)* |
| `/admin` | Admin | `AdminLayout` | `DashboardPage` *(lazy loaded, estructura base)* |
| `/admin/products` | Admin | `AdminLayout` | `AdminProductsPage` *(estructura base)* |
| `/admin/products/:id` | Admin | `AdminLayout` | `AdminProductPage` *(estructura base)* |
| `/auth` | Auth | `AuthLayout` | Redirección automática a `/auth/login` |
| `/auth/login` | Auth | `AuthLayout` | `LoginPage` *(estructura base)* |
| `/auth/register` | Auth | `AuthLayout` | `RegisterPage` *(estructura base)* |

> *Nota: `src/shop/pages/gender/GenderPage.tsx` ya se encuentra creada dentro del módulo `shop`, pendiente de conectarse al enrutador.*

---

## 🗂️ Estructura del Proyecto

```text
teslo-shop/
├── public/                     # Recursos estáticos (favicon.svg, icons.svg)
├── src/
│   ├── admin/                  # Módulo de administración
│   │   ├── layouts/
│   │   │   └── AdminLayout.tsx
│   │   └── pages/
│   │       ├── dashboard/      # DashboardPage.tsx (lazy)
│   │       ├── product/        # AdminProductPage.tsx
│   │       └── products/       # AdminProductsPage.tsx
│   ├── auth/                   # Módulo de autenticación
│   │   ├── layouts/
│   │   │   └── AuthLayout.tsx
│   │   └── pages/
│   │       ├── login/          # LoginPage.tsx
│   │       └── register/       # RegisterPage.tsx
│   ├── shop/                   # Módulo de tienda pública
│   │   ├── components/         # CustomHeader, CustomJumbotron, CustomFooter
│   │   ├── layouts/
│   │   │   └── ShopLayout.tsx
│   │   └── pages/
│   │       ├── gender/         # GenderPage.tsx
│   │       ├── home/           # HomePage.tsx
│   │       └── product/        # ProductPage.tsx
│   ├── components/ui/          # Componentes shadcn/ui (button.tsx, input.tsx)
│   ├── lib/
│   │   └── utils.ts            # Utilidades (cn)
│   ├── app-router.tsx          # Definición de rutas con React Router
│   ├── TesloShopApp.tsx        # Componente raíz con RouterProvider
│   ├── TesloShopApp.css        # Estilos globales, tokens y tema Tailwind v4
│   └── main.tsx                # Punto de entrada de React
├── components.json             # Configuración de shadcn/ui (base-lyra)
├── eslint.config.js            # Reglas de ESLint + TypeScript + React Hooks
├── index.html                  # Documento HTML y carga de Montserrat Alternates
├── package.json                # Dependencias y scripts
└── vite.config.ts              # Configuración de Vite, Tailwind y React Compiler
```

---

## 🛠️ Stack Tecnológico

| Categoría | Tecnología | Versión |
| :--- | :--- | :--- |
| **Framework UI** | React + React Compiler | `19.3.1` |
| **Lenguaje** | TypeScript | `~6.0.3` |
| **Empaquetador** | Vite | `8.4.3` |
| **Enrutamiento** | React Router | `8.5.4` |
| **Estilos** | Tailwind CSS + `tw-animate-css` | `4.3.5` |
| **Componentes UI** | shadcn/ui (`@base-ui/react`) | `4.24.1` / `1.9.0` |
| **Iconos** | Lucide React & Phosphor Icons | `1.93.0` / `2.1.10` |
| **Linter** | ESLint + `typescript-eslint` | `10.17.0` |

---

## 🚀 Instalación y Uso

### 1. Clonar el repositorio

```bash
git clone https://github.com/wjuma19dev2026-wq/teslo-shop.git
cd teslo-shop
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar en modo desarrollo

```bash
npm run dev
```

---

## 📜 Scripts Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite con HMR. |
| `npm run build` | Ejecuta la verificación de tipos (`tsc -b`) y genera el build de producción. |
| `npm run lint` | Ejecuta ESLint sobre todo el proyecto. |
| `npm run preview` | Sirve localmente el build de producción generado en `dist/`. |
