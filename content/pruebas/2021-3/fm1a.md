---
title: Rapidez cuando la energía cinética es un cuarto del reposo
topics: [relatividad]
paper: false
---
# pt
Uma partícula se move com velocidade constante. Sua energia cinética é igual a $1/4$ de sua energia de repouso. Qual é o módulo da velocidade da partícula? Expresse o resultado em termos da velocidade da luz, $c$.

- [x] $0{,}60c$
- [ ] $0{,}50c$
- [ ] $0{,}67c$
- [ ] $0{,}71c$
- [ ] $0{,}80c$

# es
Una partícula se mueve con velocidad constante. Su energía cinética es igual a $1/4$ de su energía de reposo. ¿Cuál es el módulo de la velocidad de la partícula? Expresa el resultado en términos de la velocidad de la luz, $c$.

# pistas
1. La energía total es la de reposo más la cinética.
2. La energía total también es $\gamma mc^2$. Compara y halla $\gamma$.
3. Despeja $v/c$ de $\gamma=1/\sqrt{1-v^2/c^2}$.

# errores

1. Toma $v^2/c^2=\frac14$. El $\frac14$ es la razón entre energías: $\gamma-1=\frac14$.
2. A $0{,}67c$ la energía cinética ya es el $35\%$ de la energía de reposo, no el $25\%$.
3. Usa $K=\frac12mv^2$, que da $v^2=\frac12c^2$. A esa rapidez la fórmula clásica ya no vale.
4. A $0{,}80c$, $\gamma=\frac53$ y la energía cinética es $\frac23$ de la energía de reposo, no $\frac14$.

# solución
La energía cinética es comparable con la de reposo, así que hay que usar la relatividad.

**El factor $\gamma$.** La energía total de una partícula de masa $m$ es $E=\gamma mc^2$, con $\gamma=1/\sqrt{1-v^2/c^2}$. La energía de reposo es $mc^2$, y la cinética es la diferencia:

$$K=\gamma mc^2-mc^2=(\gamma-1)mc^2$$

El enunciado da $K=\frac14mc^2$:

$$\gamma-1=\frac14\quad\Rightarrow\quad\gamma=\frac54$$

**La velocidad.** De la definición de $\gamma$,

$$\sqrt{1-\frac{v^2}{c^2}}=\frac1\gamma=\frac45$$

Se eleva al cuadrado y se despeja:

$$\frac{v^2}{c^2}=1-\frac{16}{25}=\frac{9}{25}$$

$$v=\frac35c=0{,}60c$$

**Comprobación.** El momento es $p=\gamma mv=\frac54\cdot\frac35mc=\frac34mc$. La relación $E^2=(pc)^2+(mc^2)^2$ da $\left(\frac34\right)^2+1=\frac{25}{16}$, el cuadrado de $\frac54$.

**Error común.** Usar $K=\frac12mv^2$. Eso da $v^2=\frac12c^2$ y $v\approx0{,}71c$, que está entre las opciones. A esa rapidez la fórmula clásica ya no vale.
