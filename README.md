# Portafolio

Portafolio personal hecho con **React 19 + Vite** y publicado en **GitHub Pages** con GitHub Actions.

## Editar el contenido

Todo el texto está en [`src/data/profile.js`](src/data/profile.js): nombre, rol, bio, enlaces,
habilidades, proyectos y experiencia. En los textos, `**así**` se muestra en negrita.
Los componentes no necesitan cambios.

- La foto está en `public/foto.jpg`; reemplázala por otra con el mismo nombre si quieres.
- Deja un enlace en `''` para ocultarlo. Los repositorios de `github.hidden` no aparecen en “Actividad reciente”.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub. Si lo llamas `tu-usuario.github.io`, el sitio quedará en
   `https://tu-usuario.github.io/`; con cualquier otro nombre quedará en
   `https://tu-usuario.github.io/nombre-del-repo/`. Funciona igual en los dos casos.
2. Sube el código:
   ```bash
   git add .
   git commit -m "Portafolio inicial"
   git remote add origin https://github.com/tu-usuario/NOMBRE-DEL-REPO.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Cada `push` a `main` compila y publica el sitio automáticamente (pestaña **Actions**).

No necesitas Node.js instalado para publicar: GitHub Actions hace la compilación.

## Desarrollo local (opcional)

Requiere [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install
npm run dev       # servidor local con recarga en vivo
npm run build     # genera /dist
npm run preview   # sirve /dist para revisarlo
```

## Estructura

```
src/
  data/profile.js        ← contenido editable
  components/            ← secciones de la página
  hooks/                 ← animación de aparición
  styles.css             ← estilos y variables de color
.github/workflows/deploy.yml  ← publicación automática
```
