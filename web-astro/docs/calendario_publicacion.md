# Calendario de publicación escalonada

Para que Google no lo vea como una avalancha de páginas, el día del lanzamiento sale la web base: portada, comparativas, «Para quién es» (urbanizaciones, ayuntamientos y clubes) y las 6 primeras guías. Después, la cola sale a razón de **una página cada martes y cada jueves**.

- La fecha de arranque va en `LANZAMIENTO` (en `src/lib/publicado.ts` o como variable al construir: `LANZAMIENTO=2027-01-12 npm run build`).
- La web hay que **reconstruirla cada día** con una tarea programada, para que cada página salga en su fecha.
- Los enlaces a páginas que aún no han salido se quitan solos al construir, así que no quedan enlaces rotos.
- Para ver todo en local: `VISTA_PREVIA=1 npm run build`.
- Para añadir una página: un `.md` en `src/content/articulos` (guía) o en `src/content/reservas` (instalación) con el siguiente número de `orden`.

Lo de piscina va antes de abril, porque las búsquedas suben de mayo a julio.

| Orden | Página | Dirección |
|---|---|---|
| 0 | Reservas de la pista de pádel de la urbanización | /reservas/pista-de-padel/ |
| 1 | ¿Es obligatorio el socorrista en la piscina comunitaria? | /guias/socorrista-piscina-comunitaria/ |
| 2 | Reservas de la pista de tenis de la comunidad | /reservas/pista-de-tenis/ |
| 3 | Construir una pista de pádel en la comunidad de vecinos | /guias/construir-pista-de-padel-en-la-comunidad/ |
| 4 | Reservas por turnos para el gimnasio de la comunidad | /reservas/gimnasio/ |
| 5 | Ruido de la pista de pádel en la comunidad de vecinos | /guias/ruido-pista-de-padel-comunidad-de-vecinos/ |
| 6 | ¿Se puede fumar en la piscina comunitaria y en las zonas comunes? | /guias/se-puede-fumar-en-la-piscina-comunitaria/ |
| 7 | Reservas de la sauna de la urbanización | /reservas/sauna/ |
| 8 | Normas de uso del gimnasio de la comunidad | /guias/normas-gimnasio-comunidad-de-vecinos/ |
| 9 | Reservas de la sala común y el local social | /reservas/sala-comun/ |
| 10 | ¿Pueden los inquilinos usar la piscina y las zonas comunes? | /guias/inquilinos-piscina-y-zonas-comunes/ |
| 11 | Cargador de coche eléctrico en el garaje comunitario | /guias/cargador-coche-electrico-garaje-comunitario/ |
| 12 | Reservas de la zona de barbacoa de la urbanización | /reservas/barbacoa/ |
| 13 | Invitados en la piscina comunitaria | /guias/invitados-piscina-comunitaria/ |
| 14 | Normas de uso de las zonas comunes | /guias/normas-uso-zonas-comunes-comunidad/ |
| 15 | Reservas de la pista polideportiva y de baloncesto | /reservas/pista-polideportiva/ |
| 16 | Horario de la piscina comunitaria | /guias/horario-piscina-comunitaria/ |
| 17 | Normas de la sauna comunitaria | /guias/normas-sauna-comunitaria/ |
| 18 | Reservas del frontón y la pista de squash | /reservas/fronton-y-squash/ |
| 19 | ¿Se puede hacer barbacoa en una comunidad de vecinos? | /guias/se-puede-hacer-barbacoa-en-una-comunidad-de-vecinos/ |
| 20 | Normas de la pista de tenis de la comunidad | /guias/normas-pista-de-tenis-comunidad/ |
| 21 | Turnos para el cargador compartido del garaje | /reservas/cargador-coche-electrico/ |
| 22 | Normas del local social y la sala común | /guias/normas-uso-local-social-comunidad/ |
| 23 | ¿Puede la comunidad alquilar o cobrar por las zonas comunes? | /guias/alquilar-zonas-comunes-comunidad/ |
| 24 | Cámaras de vigilancia en las zonas comunes | /guias/camaras-videovigilancia-zonas-comunes/ |
| 25 | Terraza comunitaria de uso privativo: quién paga y qué se puede hacer | /guias/terraza-comunitaria-uso-privativo/ |
| 26 | ¿Puede la comunidad prohibir la piscina o la pista a un vecino moroso? | /guias/moroso-uso-piscina-zonas-comunes/ |
| 27 | Normas del parque infantil de la comunidad | /guias/normas-parque-infantil-comunidad/ |
| 28 | Cómo organizar los turnos de la pista de pádel sin WhatsApp | /guias/turnos-pista-de-padel-sin-whatsapp/ |
| 29 | ¿Se puede cerrar la piscina comunitaria? | /guias/se-puede-cerrar-la-piscina-comunitaria/ |
| 30 | Perros en las zonas comunes de la comunidad | /guias/perros-zonas-comunes-comunidad/ |
| 31 | ¿Cuánto cuesta una app de reservas para la comunidad? | /guias/cuanto-cuesta-app-reservas-comunidad/ |
| 32 | Reglamento de uso de las instalaciones deportivas municipales | /guias/reglamento-uso-instalaciones-deportivas-municipales/ |
| 33 | Ordenanza de la pista de pádel municipal: ¿tasa o precio público? | /guias/ordenanza-pista-de-padel-municipal/ |
| 34 | Cómo gestionar la pista de pádel de un pueblo | /guias/gestionar-pista-de-padel-municipal/ |
| 35 | Reglamento interno de un club deportivo | /guias/reglamento-interno-club-deportivo/ |
| 36 | Libro de socios de un club deportivo o social | /guias/libro-de-socios-club-deportivo/ |
| 37 | ¿Playtomic o un sistema de reservas propio para un club privado? | /guias/playtomic-o-reservas-propias-club-privado/ |
| 38 | Estatutos de un club deportivo | /guias/estatutos-club-deportivo/ |
