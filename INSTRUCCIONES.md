# Publicar la cuenta atrás en GitHub Pages

## Paso 0 — Copiar la imagen (solo una vez)

En PowerShell:

```powershell
cd C:\Users\Adri\comunion-angel-countdown
.\copiar-imagen.ps1
```

O manualmente: copia `invitacion_angel_one_piece.jpeg` del Escritorio a la carpeta `assets\` de este proyecto.

## Paso 1 — Probar en el ordenador

```powershell
cd C:\Users\Adri\comunion-angel-countdown
python -m http.server 8080
```

Abre en el navegador: http://localhost:8080

Debes ver el cartel y los números cambiando cada segundo.

## Paso 2 — Subir a GitHub

1. En https://github.com/new crea un repositorio llamado `comunion-angel-countdown` (público, sin README).

2. En PowerShell:

```powershell
cd C:\Users\Adri\comunion-angel-countdown
git init
git add .
git commit -m "Cuenta atrás Comunión de Ángel"
git remote add origin https://github.com/TU_USUARIO/comunion-angel-countdown.git
git branch -M main
git push -u origin main
```

(Sustituye `TU_USUARIO` por tu usuario de GitHub.)

## Paso 3 — Activar GitHub Pages

1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: **main**, carpeta **/ (root)** → **Save**
4. Espera 1–2 minutos. Tu enlace será:

**https://TU_USUARIO.github.io/comunion-angel-countdown/**

Compártelo por WhatsApp o ponlo en un código QR en la invitación.

## Datos del evento

- **Fecha:** 24 de mayo de 2026, 12:30
- **Zona horaria:** España (Madrid, CEST UTC+2)

## Ajustar las cajas del contador

Si no cubren bien los números del cartel, edita en `styles.css` las líneas de `.countdown` (`top` y `width`).
