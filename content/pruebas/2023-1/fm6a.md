---
title: Masa de un cuerpo que explota en dos partes de 3 kg
topics: [relatividad]
paper: false
---
# pt
Um corpo de massa $M$ encontra-se em repouso no referencial do laboratório quando sofre uma explosão. Após explodir, ele se divide em duas partes idênticas, cada uma com massa de $3{,}0\un{kg}$, que se movem com velocidade de módulo $v=4c/5$. Qual o valor de $M$?

- [x] $10\un{kg}$
- [ ] $20\un{kg}$
- [ ] $16\un{kg}$
- [ ] $13\un{kg}$
- [ ] $3{,}6\un{kg}$

# es
Un cuerpo de masa $M$ está en reposo en el sistema de referencia del laboratorio cuando sufre una explosión. Después de explotar, se divide en dos partes idénticas, cada una con masa de $3{,}0\un{kg}$, que se mueven con velocidad de módulo $v=4c/5$. ¿Cuál es el valor de $M$?

# pistas
1. En relatividad se conserva la energía total, no la suma de las masas.
2. Antes de la explosión la energía es $Mc^2$. Después, cada parte tiene $\gamma mc^2$.
3. Halla $\gamma$ para $v=4c/5$: la raíz es exacta.

# errores

1. Es el doble de lo correcto. Cada parte aporta $\gamma m=5\un{kg}$, y son dos.
2. Pediría que cada parte aportara $8\un{kg}$. Con $\gamma=\frac53$, cada una aporta $5\un{kg}$.
3. Pediría que cada parte aportara $6{,}5\un{kg}$. Con $\gamma=\frac53$, cada una aporta $5\un{kg}$.
4. Multiplica por $\sqrt{1-v^2/c^2}=\frac35$ en lugar de dividir. Da menos que los $6\un{kg}$ de las dos partes, y su energía cinética tiene que salir de la masa.

# solución
En la explosión se conserva la energía relativista total, que incluye la energía de reposo. La masa total, en cambio, no se conserva.

**Antes.** El cuerpo está en reposo, y toda su energía es de reposo: $E=Mc^2$.

**Después.** Una partícula de masa $m$ y rapidez $v$ tiene energía $\gamma mc^2$, con $\gamma=1/\sqrt{1-v^2/c^2}$. Las dos partes tienen la misma masa y la misma rapidez, así que suman $2\gamma mc^2$. Salen en sentidos opuestos, y el momento total sigue siendo cero.

**Igualamos.** El factor $c^2$ se cancela:

$$Mc^2=2\gamma mc^2\quad\Rightarrow\quad M=2\gamma m$$

**Los números.** Con $v=4c/5$,

$$\gamma=\frac{1}{\sqrt{1-16/25}}=\frac1{\sqrt{9/25}}=\frac53$$

$$M=2\cdot\frac53\cdot3{,}0\un{kg}=10\un{kg}$$

**Comprobación.** $M$ debe ser mayor que $3{,}0+3{,}0=6{,}0\un{kg}$, porque parte de la masa se volvió energía cinética. Los $4\un{kg}$ que faltan son justo $2(\gamma-1)m=2\cdot\frac23\cdot3{,}0$.

**Error común.** $3{,}6\un{kg}$ sale de multiplicar por $\sqrt{1-v^2/c^2}=\frac35$ en lugar de dividir. Una masa menor que la suma de las partes es imposible aquí.
