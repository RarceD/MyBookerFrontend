# Publicar la web nueva en meapunto.online

1. **App en app.meapunto.online** (Rubén): DNS, nginx y certificado. La web comercial ocupa meapunto.online.
2. **Buzón contacto@meapunto.online** creado.
3. **Fecha de arranque**: ponerla en `scripts/publicar-diario.sh` (LANZAMIENTO).
4. **Tarea diaria** en el servidor: `0 7 * * * /ruta/meapunto-web/scripts/publicar-diario.sh`. Cada martes y jueves aparece una página nueva y se avisa a los buscadores.
5. **Redirecciones 301** de la web anterior, en el bloque `server` de meapunto.online:

```nginx
location = /comunidades/ { return 301 /; }
location = /administradores-de-fincas/ { return 301 /; }
location = /reservar-pista-padel-urbanizacion/ { return 301 /reservas/pista-de-padel/; }
location = /normas-pista-padel-comunidad/ { return 301 /guias/normas-pista-padel-comunidad-de-vecinos/; }
```

6. **Google Search Console**: dar de alta meapunto.online y enviar `https://meapunto.online/sitemap-index.xml`.
7. **Bing Webmaster Tools**: importar desde Search Console.
