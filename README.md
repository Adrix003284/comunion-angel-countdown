# Cuenta atrás — Comunión de Ángel

Contador en vivo para el **24 de mayo de 2026 a las 12:30** (hora de España, Madrid).

## Ver en local

```powershell
cd comunion-angel-countdown
python -m http.server 8080
```

Abre http://localhost:8080

## Publicar en GitHub Pages

```powershell
cd comunion-angel-countdown
git init
git add .
git commit -m "Cuenta atrás Comunión de Ángel"
git remote add origin https://github.com/TU_USUARIO/comunion-angel-countdown.git
git branch -M main
git push -u origin main
```

En GitHub: **Settings → Pages → Branch `main` / root** → enlace:

`https://TU_USUARIO.github.io/comunion-angel-countdown/`

## Imagen del cartel

Coloca el archivo en:

`assets/invitacion_angel_one_piece.jpeg`

(Copia desde el Escritorio si hace falta.)

## Ajustar posición del contador

En `styles.css`, propiedades `.countdown`: `top` y `width`.
