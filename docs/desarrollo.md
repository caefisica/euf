# Revisar un cambio

`bun run check` corre todas las revisiones. Las pruebas del navegador necesitan
antes `bunx playwright install chromium-headless-shell`.

`bun run look DIR /pruebas/2025-1/mc1a` toma capturas en los tres tamaños, con
tema claro y oscuro. Con `!` al final de la ruta, la captura muestra la pregunta
ya respondida.

## Sincronizar el progreso

Un código de 12 caracteres une los dispositivos de una persona. `worker/` guarda
en Cloudflare los intentos de cada código, y `src/store/sync.ts` es lo que usan
las páginas. El código es el único secreto: va en el cuerpo de la petición, nunca
en una dirección ni en un registro.

Para probarlo en tu computadora, corre `bun run build` una vez, luego
`bun run dev:api` en una terminal y `bun run dev` en otra. Los datos quedan en
`.wrangler/`.
