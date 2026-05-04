# Publicación y Persistencia

## Publicar en GitHub Pages

1. Sube este proyecto a un repositorio de GitHub.
2. En GitHub, ve a `Settings > Pages`.
3. En `Build and deployment`, elige `GitHub Actions`.
4. Haz push a la rama `main`.
5. El workflow `.github/workflows/deploy-pages.yml` compila la app y publica `dist`.

## Cambios del menú Gestionar

La app ya guarda los cambios del menú `Gestionar` en `localStorage`.
Eso funciona también publicada en GitHub Pages, pero solo para el navegador donde se editó.

Para que los cambios queden guardados para todos los visitantes, GitHub Pages necesita un backend externo, porque es hosting estático y no puede escribir datos en el servidor.

Opciones recomendadas:

- Supabase: simple para guardar `solutions` en una tabla y leerlos al cargar.
- Firebase Firestore: buena opción si ya usan Firebase en otros productos NPR.
- API propia: endpoint `GET /solutions` y `POST /solutions` protegido por login.

No conviene guardar cambios escribiendo directo a GitHub desde el navegador, porque habría que exponer un token con permisos de escritura.
