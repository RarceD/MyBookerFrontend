// Publicación escalonada: cada página de la cola sale en su día, no todas de golpe.
// LANZAMIENTO = día en que la web nueva sale en meapunto.online (null mientras no se publique).
// La cola empieza ese día y sale una página cada martes y cada jueves.
// La web hay que volver a construirla cada día (tarea programada) para que vayan apareciendo.
// También se puede pasar al construir: LANZAMIENTO=2027-01-12 npm run build
export const LANZAMIENTO: string | null = process.env.LANZAMIENTO || null; // p. ej. '2027-01-12'
const DIAS_DE_PUBLICACION = [2, 4]; // martes y jueves

export function hoyMadrid(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

/** Fecha (AAAA-MM-DD) en que sale el número «orden» de la cola. */
export function fechaDe(orden: number, inicio: string = LANZAMIENTO ?? '2027-01-12'): string {
  const d = new Date(inicio + 'T12:00:00Z');
  let n = -1;
  for (;;) {
    if (n === -1 || DIAS_DE_PUBLICACION.includes(d.getUTCDay())) n++;
    if (n === orden) return d.toISOString().slice(0, 10);
    d.setUTCDate(d.getUTCDate() + 1);
  }
}

export function publicado(orden: number): boolean {
  if (process.env.VISTA_PREVIA === '1') return true;
  if (!LANZAMIENTO) return false;
  return fechaDe(orden) <= hoyMadrid();
}
