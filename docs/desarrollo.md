# Revisar un cambio

`bun run check` corre todas las revisiones. Las pruebas del navegador necesitan
antes `bunx playwright install chromium-headless-shell`.

`bun run look DIR /pruebas/2025-1/mc1a` toma capturas en los tres tamaños, con
tema claro y oscuro. Con `!` al final de la ruta, la captura muestra la pregunta
ya respondida.

## Estilos

Cada componente de `src/parts/` tiene sus estilos al lado, en
`<componente>.module.css`, y ningún otro archivo los importa. Desde afuera solo
se le pasa un `class` para ubicarlo o una propiedad que él lee, como
`--spectrum-height`. Una página junta componentes y no tiene más estilos que los
de su propia distribución. `src/theme.css` y `src/areas.css` guardan los colores
y tamaños que todos comparten.

## Cuentas

Una cuenta es un correo que Google o GitHub ya verificó. Quien usa el mismo
correo en los dos entra a la misma cuenta. `worker/` guarda en Cloudflare los
intentos de cada cuenta, y `src/store/sync.ts` es lo que usan las páginas. El
servidor no guarda el correo: solo está en una cookie firmada del navegador, y
los intentos se guardan bajo su SHA-256.

El Worker necesita estos secretos, que se ponen con `wrangler secret put`:

- `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID` y `GITHUB_CLIENT_SECRET`
- `SESSION_SECRET`: un texto al azar que firma las cookies. Si lo cambias, todos
  tienen que entrar otra vez, pero nadie pierde nada.

Los dos clientes de OAuth tienen registrada la dirección
`https://euf.caefisica.workers.dev/cuenta`.

Las pruebas usan un Google y un GitHub de mentira (`tests/providers.ts`). Para
entrar de verdad en tu computadora, crea tus propios clientes con la dirección
`http://localhost:5173/cuenta` y pon los secretos en `.env`. Corre
`bun run build` una vez, luego `bun run dev:api` en una terminal y `bun run dev`
en otra. Los datos quedan en `.wrangler/`.
