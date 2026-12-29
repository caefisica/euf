---
title: Número de estados ocupados en un metal
topics: [moleculas]
paper: true
---
# pt
A densidade de estados eletrônicos em um metal como função da energia $E$ (medida a partir do fundo da banda de valência) é $g(E)=A\sqrt E$, onde $A$ é uma constante. Sendo $E_F$ a energia de Fermi, qual o número total de estados ocupados $N$? Desconsidere a degenerescência de spin e, para seus cálculos, considere temperatura nula $T=0$.

- [x] $N=\dfrac23AE_F^{3/2}$.
- [ ] $N=\dfrac12A/E_F^{1/2}$.
- [ ] $N=AE_F^{1/2}$.
- [ ] $N=AE_F$.
- [ ] $N=2AE_F$.

# es
La densidad de estados electrónicos en un metal en función de la energía $E$ (medida desde el fondo de la banda de valencia) es $g(E)=A\sqrt E$, donde $A$ es una constante. Si $E_F$ es la energía de Fermi, ¿cuál es el número total de estados ocupados $N$? No tomes en cuenta la degeneración de espín y, para tus cálculos, considera temperatura nula, $T=0$.

# pistas
1. A $T=0$, ¿qué estados están llenos y cuáles vacíos?
2. $g(E)\,\dd E$ es el número de estados entre $E$ y $E+\dd E$. Súmalos desde el fondo de la banda hasta el último estado lleno.

# errores

1. Deriva $g(E)$ en lugar de integrarla. Así, el número de estados bajaría al subir $E_F$.
2. Es la densidad de estados en el nivel de Fermi, $g(E_F)$. Falta integrar desde cero hasta $E_F$.
3. Integra como si $g$ fuera la constante $A$. Al integrar $\sqrt E$ el exponente es $\frac32$.
4. El exponente no es correcto. Al integrar $\sqrt E$ sube de $\frac12$ a $\frac32$, y el factor es $\frac23$.

# solución
La densidad de estados dice cuántos hay por unidad de energía: entre $E$ y $E+\dd E$ hay $g(E)\,\dd E$ estados. Los electrones son fermiones y no comparten estado, así que llenan los niveles desde abajo. A $T=0$ están llenos todos los estados con $E<E_F$ y vacíos los demás.

**La suma.** El número de estados ocupados es

$$N=\int_0^{E_F}g(E)\,\dd E=A\int_0^{E_F}E^{1/2}\,\dd E$$

**La integral.** La primitiva de $E^{1/2}$ es $\frac23E^{3/2}$, que vale cero en $E=0$:

$$N=A\left[\frac23E^{3/2}\right]_0^{E_F}=\frac23AE_F^{3/2}$$

**Comprobación.** Al derivar, $\dfrac{\dd N}{\dd E_F}=AE_F^{1/2}=g(E_F)$: si sube un poco el nivel de Fermi, se agregan los estados que hay justo ahí.

**Error común.** $AE_F^{1/2}$ es la densidad de estados en el nivel de Fermi, no el número total. Y $\frac12A/E_F^{1/2}$ sale de derivar $g$ en lugar de integrarla.
