# Landing Terreno IAD

Landing page moderna para promoción de terrenos con diseño glassmorphism y efectos de scroll stacking.

## 🚀 Características

- **Diseño Glassmorphism**: Efectos de cristal esmerilado con transparencias
- **Scroll Stacking**: Efecto de apilado de secciones durante el scroll
- **Animaciones**: Revelación de elementos con Intersection Observer
- **Responsive**: Diseño adaptativo para todos los dispositivos
- **Tailwind CSS**: Utilidades CSS modernas y personalizables
- **TypeScript**: Tipado estático para mejor desarrollo

## 🛠️ Tecnologías

- [Astro](https://astro.build/) - Framework web moderno
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utilitario
- [TypeScript](https://www.typescriptlang.org/) - Superset de JavaScript

## 📁 Estructura del Proyecto

```
.
├─ package.json
├─ astro.config.mjs
├─ tailwind.config.js
├─ tsconfig.json
├─ src/
│  ├─ data/terreno.ts      # Datos del terreno
│  ├─ styles/tailwind.css  # Estilos CSS
│  ├─ scripts/reveal.ts    # Scripts de animación
│  ├─ components/          # Componentes reutilizables
│  └─ pages/              # Páginas de la aplicación
└─ public/                # Archivos estáticos
```

## 🚀 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd terreno-10ha-web
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

4. **Construir para producción**
   ```bash
   npm run build
   ```

5. **Previsualizar build**
   ```bash
   npm run preview
   ```

## 🎨 Personalización

### Colores
Edita `tailwind.config.js` para cambiar la paleta de colores:
```js
colors: {
  primary: "#16a34a",    // Verde principal
  ink: "#0b1220"         // Color de fondo
}
```

### Contenido
Modifica `src/data/terreno.ts` para actualizar:
- Información de contacto
- Detalles del terreno
- Características y beneficios
- Galería de imágenes
- Coordenadas del mapa

### Imágenes
Reemplaza las imágenes en `public/`:
- `hero.jpg` - Imagen principal
- `gallery-*.jpg` - Imágenes de la galería
- `logo.svg` - Logo del proyecto

## 📱 Responsive Design

El proyecto está optimizado para:
- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+
- **Large**: 1280px+

## 🎭 Efectos Visuales

### Glassmorphism
- Transparencias con `backdrop-blur`
- Bordes sutiles con `border-glass`
- Sombras personalizadas con `shadow-glass`

### Scroll Stacking
- Secciones sticky que se apilan durante el scroll
- Z-index progresivo para profundidad
- Transiciones suaves entre panes

### Animaciones
- `reveal-up`: Elementos que aparecen desde abajo
- `fade-in`: Elementos que aparecen gradualmente
- Activación automática con Intersection Observer

## 🔧 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo en `http://localhost:4321`
- `npm run build` - Construcción para producción
- `npm run preview` - Previsualización del build

## 📄 Licencia

Este proyecto es privado y está destinado para uso comercial.

## 🤝 Soporte

Para soporte técnico o consultas sobre el proyecto, contacta al equipo de desarrollo.
