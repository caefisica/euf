---
title: Masa de un cuerpo que explota en dos partes de 8 kg
topics: [relatividad]
paper: false
---
# pt
Um corpo de massa $M$ encontra-se em repouso no referencial do laboratório quando sofre uma explosão. Após explodir, ele se divide em duas partes idênticas, cada uma com massa de $8{,}0\un{kg}$, que se movem com velocidade de módulo $v=3c/5$. Qual o valor de $M$?

- [x] $20\un{kg}$
- [ ] $10\un{kg}$
- [ ] $16\un{kg}$
- [ ] $13\un{kg}$
- [ ] $3{,}6\un{kg}$

# es
Un cuerpo de masa $M$ está en reposo en el sistema de referencia del laboratorio cuando sufre una explosión. Después de explotar, se divide en dos partes idénticas, cada una con masa de $8{,}0\un{kg}$, que se mueven con velocidad de módulo $v=3c/5$. ¿Cuál es el valor de $M$?

# pistas
1. ¿La masa inicial es igual a la suma de las masas finales? Piensa de dónde sale la energía cinética.
2. Iguala la energía total antes y después de la explosión.
3. Cada parte tiene energía $\gamma mc^2$, y con $v=3c/5$ el factor $\gamma$ es una fracción sencilla.

# errores

1. Es el aporte de una sola parte, $\gamma m=10\un{kg}$, y son dos.
2. Suma las masas de las partes. Falta su energía cinética, que también salió de la masa $M$.
3. Multiplica por $\sqrt{1-v^2/c^2}=\frac45$ en lugar de dividir: $16\cdot\frac45=12{,}8$. Da menos que la suma de las partes, y tiene que dar más.
4. Es menor que la masa de una sola parte, $8\un{kg}$.

# solución
En la explosión se conserva la energía relativista total, que incluye la energía de reposo. La masa total, en cambio, no se conserva.

**Antes.** El cuerpo está en reposo, y toda su energía es de reposo: $E=Mc^2$.

**Después.** Una partícula de masa $m$ y rapidez $v$ tiene energía $\gamma mc^2$, con $\gamma=1/\sqrt{1-v^2/c^2}$. Las dos partes tienen la misma masa y la misma rapidez, así que suman $2\gamma mc^2$. Salen en sentidos opuestos, y el momento total sigue siendo cero.

**Igualamos.** El factor $c^2$ se cancela:

$$Mc^2=2\gamma mc^2\quad\Rightarrow\quad M=2\gamma m$$

**Los números.** Con $v=3c/5$,

$$\gamma=\frac{1}{\sqrt{1-9/25}}=\frac1{\sqrt{16/25}}=\frac54$$

$$M=2\cdot\frac54\cdot8{,}0\un{kg}=20\un{kg}$$

**Comprobación.** Las partes suman $16\un{kg}$. Los $4\un{kg}$ restantes son la energía cinética dividida entre $c^2$: $2(\gamma-1)m=2\cdot\frac14\cdot8{,}0=4\un{kg}$.

**Error común.** $16\un{kg}$ es la suma de las masas. En relatividad la masa total no se conserva cuando hay energía cinética en juego.
