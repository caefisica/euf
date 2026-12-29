---
title: Dos espines con signo menos en el acoplamiento
topics: [momento-angular]
paper: false
---
# pt
Dois spins 1/2, $\vec S_1$ e $\vec S_2$, têm sua interação descrita por meio do hamiltoniano

$$H=- J\vec S_1\cdot\vec S_2$$

$$=- J(S_1^xS_2^x+S_1^yS_2^y+S_1^zS_2^z),$$

em que $J>0$ dá a escala de energia do problema. A respeito desse sistema, considere as afirmações a seguir.

I. O estado fundamental possui spin total igual a 1.
II. O estado excitado possui spin total igual a 0.
III. O estado fundamental é degenerado.

Quais das afirmações são verdadeiras?

- [x] Todas as afirmações estão corretas.
- [ ] Apenas I e III.
- [ ] Apenas II e III.
- [ ] Nenhuma das afirmações está correta.
- [ ] Apenas I e II.

# es
La interacción de dos espines 1/2, $\vec S_1$ y $\vec S_2$, se describe con el hamiltoniano

$$H=- J\vec S_1\cdot\vec S_2$$

$$=- J(S_1^xS_2^x+S_1^yS_2^y+S_1^zS_2^z),$$

donde $J>0$ da la escala de energía del problema. Sobre este sistema, considera las siguientes afirmaciones.

I. El estado fundamental tiene espín total igual a 1.
II. El estado excitado tiene espín total igual a 0.
III. El estado fundamental es degenerado.

¿Cuáles de las afirmaciones son verdaderas?

- [x] Todas las afirmaciones son correctas.
- [ ] Solo I y III.
- [ ] Solo II y III.
- [ ] Ninguna de las afirmaciones es correcta.
- [ ] Solo I y II.

# pistas
1. Define $\vec S=\vec S_1+\vec S_2$ y calcula $S^2$. ¿Dónde aparece $\vec S_1\cdot\vec S_2$?
2. Dos espines 1/2 se combinan en espín total $0$ o $1$. ¿Cuántos estados tiene cada uno?
3. Mira el signo delante del producto para saber cuál de los dos queda abajo.

# errores

1. Falta la II. Dos espines 1/2 solo dan espín total 1 o 0, y si el fundamental es el triplete, el excitado es el singlete.
2. Falta la I. Con el signo menos, el triplete tiene la energía más baja, $-\frac14J\hbar^2$.
3. Olvida el signo menos del hamiltoniano. Con él, el triplete queda abajo, y las tres afirmaciones son correctas.
4. Falta la III. El estado fundamental es el triplete, que tiene tres estados con la misma energía.

# solución
Con $\vec S=\vec S_1+\vec S_2$ se tiene $S^2=S_1^2+S_2^2+2\vec S_1\cdot\vec S_2$, de donde

$$\vec S_1\cdot\vec S_2=\frac12\left(S^2-S_1^2-S_2^2\right)$$

$S^2$ vale $s(s+1)\hbar^2$, y cada espín $\tfrac12$ aporta $\tfrac12\cdot\tfrac32\,\hbar^2=\tfrac34\hbar^2$:

$$\vec S_1\cdot\vec S_2=\frac{\hbar^2}{2}\left[s(s+1)-\frac32\right]$$

Dos espines $\tfrac12$ suman $s=0$ o $s=1$. El corchete vale $-\tfrac32$ en el primer caso y $2-\tfrac32=\tfrac12$ en el segundo. Hay $2s+1$ estados de cada tipo. La energía lleva además el signo menos de $H$:

| $s$ | Estados | Energía |
|:-:|:-:|:-:|
| $1$ | $3$ | $-\tfrac14J\hbar^2$ |
| $0$ | $1$ | $+\tfrac34J\hbar^2$ |

**I es verdadera.** La energía más baja es la del triplete, $s=1$.

**II es verdadera.** El nivel excitado es el singlete, $s=0$.

**III es verdadera.** El triplete tiene tres estados, $m=-1,0,1$, con la misma energía.

**Comprobación.** La traza de $H$ es cero, porque cada $S^x$, $S^y$ y $S^z$ tiene traza cero. Y en efecto $3\cdot(-\tfrac14)+\tfrac34=0$.

**Error común.** Olvidar el signo menos deja abajo al singlete, que no es degenerado.
