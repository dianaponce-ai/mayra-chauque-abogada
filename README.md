# Mayra Chauque · Abogada

Sitio institucional de una página para **mayrachauqueabogada.online** (HTML + CSS + JS, sin dependencias ni build).

## Estructura
```
index.html      Página principal
styles.css      Estilos
main.js         Menú, animaciones y formulario → WhatsApp
404.html        Página de error
.htaccess       HTTPS, dominio sin www, caché (Hostinger / Apache)
assets/         Logo, monograma, favicons, imagen para redes
```

## Marca
- **Logo:** `assets/logo-msc.png` (completo, en círculo con borde champán) y `assets/monograma-msc*.png` (header, insignia y favicons).
- **Paleta:** azul petróleo profundo `#0f2c35`, dorado champán satinado `#cdb389` y marfil cálido `#f8f3e9` (variables en `:root` de `styles.css`).
- **Textura:** grano de papel (`textura-grano-*.png`) y ondas/estrías de columna (`textura-ondas.svg`).

## Configurar
- **WhatsApp:** editar `CONFIG.whatsapp` al inicio de `main.js` (formato `549` + área + número).
- **Email:** buscar `contacto@mayrachauqueabogada.online` en `index.html`.
- **Foto:** poner `assets/mayra.jpg` y agregar `<img src="assets/mayra.jpg" alt="Dra. Mayra Chauque">` dentro de `.about__frame`.

## Deploy en Hostinger
hPanel → Sitios web → Avanzado → **Git** → repositorio `https://github.com/dianaponce-ai/mayra-chauque-abogada.git`, rama `main`, directorio vacío (`public_html`). Activar auto-deploy con el webhook que da Hostinger.

---
Desarrollado por [Nifty Agency](https://nifty-agency.com).
