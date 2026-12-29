---
title: Tercera órbita del átomo de Bohr
topics: [atomos]
paper: false
---
# pt
De acordo com o modelo de Bohr, o raio da órbita $n=1$ do átomo de hidrogênio é $a_0\approx0{,}53$ Å e a velocidade é $v_0\approx2{,}2\times10^6\un{m/s}$. O raio e a velocidade da órbita $n=3$ são, respectivamente,

- [x] $9a_0$ e $\dfrac13v_0$.
- [ ] $3a_0$ e $\dfrac19v_0$.
- [ ] $9a_0$ e $\dfrac19v_0$.
- [ ] $3a_0$ e $\dfrac13v_0$.
- [ ] $3a_0$ e $\dfrac{1}{\sqrt3}v_0$.

# es
Según el modelo de Bohr, el radio de la órbita $n=1$ del átomo de hidrógeno es $a_0\approx0{,}53$ Å y la velocidad es $v_0\approx2{,}2\times10^6\un{m/s}$. El radio y la velocidad de la órbita $n=3$ son, respectivamente,

- [x] $9a_0$ y $\dfrac13v_0$.
- [ ] $3a_0$ y $\dfrac19v_0$.
- [ ] $9a_0$ y $\dfrac19v_0$.
- [ ] $3a_0$ y $\dfrac13v_0$.
- [ ] $3a_0$ y $\dfrac{1}{\sqrt3}v_0$.

# pistas
1. Bohr cuantiza el momento angular: $m_evr=n\hbar$. Hace falta una segunda relación entre $v$ y $r$.
2. La atracción eléctrica es la fuerza centrípeta: $\dfrac{m_ev^2}{r}=\dfrac{e^2}{4\pi\epsilon_0r^2}$. De ahí $v^2\propto1/r$.
3. Combina las dos relaciones para ver cómo dependen $r$ y $v$ de $n$.

# errores

1. Intercambia los exponentes. El radio crece como $n^2$ y la velocidad baja como $1/n$, no al revés.
2. El radio es correcto, pero la velocidad baja como $1/n$, no como $1/n^2$. Lo que baja como $1/n^2$ es la energía.
3. La velocidad es correcta, pero el radio crece como $n^2$. Con $3a_0$ y $\frac13v_0$ el momento angular sería el mismo que en $n=1$.
4. Cumple la fuerza de Coulomb a un radio $3a_0$, pero su momento angular sería $\sqrt3\hbar$. En el modelo de Bohr debe ser $3\hbar$.

# solución
En el modelo de Bohr, el electrón gira en una órbita circular alrededor del protón, y su momento angular solo puede valer $m_evr=n\hbar$, con $n=1,2,3,\ldots$

**La fuerza.** La atracción eléctrica da la aceleración centrípeta. Multiplicamos la ecuación por $r^2$:

$$\frac{m_ev^2}{r}=\frac{e^2}{4\pi\epsilon_0r^2}\quad\Rightarrow\quad m_ev^2r=\frac{e^2}{4\pi\epsilon_0}$$

**La velocidad.** El lado izquierdo es $(m_evr)\,v=n\hbar\,v$. Entonces

$$v_n=\frac{e^2}{4\pi\epsilon_0\hbar}\,\frac1n$$

Con $n=1$, el primer factor es $v_0$, así que $v_n=v_0/n$.

**El radio.** De la condición de Bohr, con $v_n=v_0/n$:

$$r_n=\frac{n\hbar}{m_ev_n}=n^2\,\frac{\hbar}{m_ev_0}$$

Con $n=1$, el último factor es $a_0$, así que

$$r_n=n^2a_0$$

**La órbita pedida.** Para $n=3$, $r=9a_0$ y $v=\dfrac{v_0}{3}$. En números, $r\approx4{,}8$ Å y $v\approx0{,}73\times10^6\un{m/s}$.

**Comprobación.** El producto $vr$ debe crecer como $n$: $\dfrac{v_0}{3}\cdot9a_0=3\,v_0a_0$.

**Error común.** Con $r=3a_0$ y $v=v_0/3$ el momento angular sería el mismo que en $n=1$.

**Un detalle del enunciado.** La prueba impresa dice $a_0\approx5{,}3$ Å. Es una errata: el radio de Bohr es $0{,}53$ Å, y aquí está corregido. La respuesta no depende de ese número.
