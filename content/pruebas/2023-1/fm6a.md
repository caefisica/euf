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

# solución
La energía total se conserva. El cuerpo está en reposo al inicio y las dos partes tienen la misma rapidez:

$$Mc^2=2\gamma mc^2\quad\Rightarrow\quad M=2\gamma m$$

Con $v=4c/5$,

$$\gamma=\frac{1}{\sqrt{1-16/25}}=\frac53$$

$$M=2\cdot\frac53\cdot3{,}0\un{kg}=10\un{kg}$$

**Comprobación.** $M$ debe ser mayor que $3{,}0+3{,}0=6{,}0\un{kg}$, porque parte de la masa se volvió energía cinética. Los $4\un{kg}$ que faltan son justo $2(\gamma-1)m=2\cdot\frac23\cdot3{,}0$.

**Error común.** $3{,}6\un{kg}$ sale de multiplicar por $\sqrt{1-v^2/c^2}=\frac35$ en lugar de dividir. Una masa menor que la suma de las partes es imposible aquí.
