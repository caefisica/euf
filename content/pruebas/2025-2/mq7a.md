---
title: Dos espines con acoplamiento J positivo
topics: [momento-angular]
paper: false
---
# pt
Dois spins 1/2, $\vec S_1$ e $\vec S_2$ têm sua interação descrita por meio do hamiltoniano

$$H= J\vec S_1\cdot\vec S_2$$

$$= J(S_1^xS_2^x+S_1^yS_2^y+S_1^zS_2^z),$$

em que $J>0$ dá a escala de energia do problema. A respeito desse sistema, considere as afirmações a seguir.

I. O estado fundamental possui spin total igual a 0.
II. O estado excitado possui spin total igual a 1.
III. O estado fundamental é degenerado.

Quais das afirmações são verdadeiras?

- [x] Apenas I e II.
- [ ] Apenas I e III.
- [ ] Apenas II e III.
- [ ] Nenhuma das afirmações está correta.
- [ ] Todas as afirmações estão corretas.

# es
La interacción de dos espines 1/2, $\vec S_1$ y $\vec S_2$, se describe con el hamiltoniano

$$H= J\vec S_1\cdot\vec S_2$$

$$= J(S_1^xS_2^x+S_1^yS_2^y+S_1^zS_2^z),$$

donde $J>0$ da la escala de energía del problema. Sobre este sistema, considera las siguientes afirmaciones.

I. El estado fundamental tiene espín total igual a 0.
II. El estado excitado tiene espín total igual a 1.
III. El estado fundamental es degenerado.

¿Cuáles de las afirmaciones son verdaderas?

- [x] Solo I y II.
- [ ] Solo I y III.
- [ ] Solo II y III.
- [ ] Ninguna de las afirmaciones es correcta.
- [ ] Todas las afirmaciones son correctas.

# pistas
1. Define $\vec S=\vec S_1+\vec S_2$ y calcula $S^2$. ¿Dónde aparece $\vec S_1\cdot\vec S_2$?
2. Dos espines 1/2 se combinan en espín total $0$ o $1$. ¿Cuántos estados tiene cada uno?
3. Mira el signo delante del producto para saber cuál de los dos queda abajo.

# errores

1. La III es falsa: el estado fundamental es el singlete, que es un solo estado. Además, falta la II.
2. La III es falsa: el degenerado es el nivel excitado, el triplete. Además, falta la I.
3. Con $J>0$ el singlete tiene energía $-\frac34J\hbar^2$ y el triplete $+\frac14J\hbar^2$. Eso hace correctas la I y la II.
4. La III es falsa. El estado fundamental es el singlete, que es un solo estado. El triplete, con tres, es el nivel excitado.

# solución
Con $\vec S=\vec S_1+\vec S_2$ se tiene $S^2=S_1^2+S_2^2+2\vec S_1\cdot\vec S_2$, de donde

$$\vec S_1\cdot\vec S_2=\frac12\left(S^2-S_1^2-S_2^2\right)$$

$S^2$ vale $s(s+1)\hbar^2$, y cada espín $\tfrac12$ aporta $\tfrac12\cdot\tfrac32\,\hbar^2=\tfrac34\hbar^2$:

$$\vec S_1\cdot\vec S_2=\frac{\hbar^2}{2}\left[s(s+1)-\frac32\right]$$

Dos espines $\tfrac12$ suman $s=0$ o $s=1$. El corchete vale $-\tfrac32$ en el primer caso y $2-\tfrac32=\tfrac12$ en el segundo. Hay $2s+1$ estados de cada tipo:

| $s$ | Estados | Energía |
|:-:|:-:|:-:|
| $0$ | $1$ | $-\tfrac34J\hbar^2$ |
| $1$ | $3$ | $+\tfrac14J\hbar^2$ |

**I es verdadera.** La energía más baja es la del singlete, $s=0$.

**II es verdadera.** El nivel excitado es el triplete, $s=1$.

**III es falsa.** El singlete es un solo estado. El degenerado es el nivel excitado.

**Comprobación.** La traza de $H$ es cero, porque cada $S^x$, $S^y$ y $S^z$ tiene traza cero. Y en efecto $-\tfrac34+3\cdot\tfrac14=0$.

**Error común.** Con el signo contrario, $H=-J\vec S_1\cdot\vec S_2$, el triplete queda abajo y el estado fundamental sí es degenerado.
