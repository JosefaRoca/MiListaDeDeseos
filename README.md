# Mi Lista de Deseos

Mini proyecto personal creado para **aprender y demostrar el uso de React** en una aplicación web real, simple y desplegada.

La página funciona como una wishlist para cumpleaños y Navidad, donde se pueden explorar ideas de regalos, ver detalles, acceder a enlaces de compra y consultar tallas/gustos.

## Demo

- Sitio en producción: [mi-lista-de-deseos-taupe.vercel.app](https://mi-lista-de-deseos-taupe.vercel.app/)
- Repositorio: [github.com/JosefaRoca/MiListaDeDeseos](https://github.com/JosefaRoca/MiListaDeDeseos)

## Qué aprendí y practiqué

- **React + componentes**: separación de la UI en componentes reutilizables (`Navbar`, `Hero`, `TiendasFavoritas`, lista de deseos, `TallasYGustos`).
- **JSX y renderizado dinámico**: renderizado de listas con `.map()` a partir de datos.
- **Props/datos**: organización de información en un archivo de datos (`src/data/deseos.js`) para mostrar tarjetas de forma dinámica.
- **Estado en React**: uso de `useState` para manejar el menú móvil del navbar.
- **Estilos con Tailwind CSS**: diseño responsive, paleta personalizada y composición visual con utilidades.
- **Vite**: entorno moderno de desarrollo, build y preview.
- **Buenas prácticas básicas**: linting con ESLint, estructura del proyecto y control de versiones con Git/GitHub.

## Funcionalidades

- Hero con presentación de la wishlist.
- Sección de tiendas favoritas con enlaces externos.
- Lista de deseos con imagen, categoría, ocasión, prioridad, nota y enlace.
- Sección de tallas, colores favoritos, gustos y cosas a evitar.
- Diseño responsive para móvil y escritorio.

## Tecnologías

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)
- [ESLint](https://eslint.org/)

## Estructura principal

```text
src/
  components/
    Hero.jsx
    Navbar.jsx
    tarjetas.jsx
    TallasYGustos.jsx
    TiendasFavoritas.jsx
  data/
    deseos.js
  App.jsx
  main.jsx
  index.css
public/
  images/
  favicon.svg
```

## Ejecutar en local

1. Clona el repositorio:

```bash
git clone https://github.com/JosefaRoca/MiListaDeDeseos.git
cd MiListaDeDeseos
```

2. Instala dependencias:

```bash
npm install
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

4. Otros comandos útiles:

```bash
npm run lint
npm run build
npm run preview
```

## Despliegue en Vercel

Este proyecto se desplegó en **Vercel** para obtener una URL pública y compartir la página fuera de `localhost`.

### Pasos realizados

1. Se subió el proyecto a GitHub en el repositorio `JosefaRoca/MiListaDeDeseos`.
2. Se inició sesión en [Vercel](https://vercel.com/) con GitHub.
3. Se importó el repositorio desde **Add New... > Project**.
4. Vercel detectó automáticamente que era un proyecto **Vite + React**.
5. Se verificó la configuración de build:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Se realizó el deploy y Vercel generó una URL pública.

### Ajustes importantes para producción

- **Rutas de imágenes**: se corrigieron rutas de `/public/images/...` a `/images/...`, que es la forma correcta de servir archivos desde `public/` en Vite.
- **Case-sensitive en Linux**: se corrigió el casing de componentes (`Hero.jsx`, `Navbar.jsx`) porque en Windows puede funcionar, pero en Vercel/Linux los imports distinguen mayúsculas y minúsculas.
- **Redeploy automático**: cada `git push` a la rama `main` genera un nuevo despliegue en Vercel.

## Estado del proyecto

Proyecto personal finalizado como ejercicio de aprendizaje. Puede seguir mejorando con nuevas ideas, animaciones, filtros, persistencia de reservas o un backend en el futuro.
