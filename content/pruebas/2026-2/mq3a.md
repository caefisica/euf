---
title: Perturbación del estado fundamental en tres niveles
topics: [perturbaciones]
paper: true
---
# pt
Considere um sistema de três níveis descrito pelo Hamiltoniano

$$\hat H=\begin{pmatrix}E_0&\lambda&0\\\lambda&2E_0&\lambda\\0&\lambda&3E_0\end{pmatrix},$$

onde $E_0>0$ e $\lambda$ são constantes reais com dimensão de energia e $|\lambda|\ll E_0$. Determine a energia do estado fundamental desse sistema usando teoria de perturbação até a ordem mais baixa não nula em $\lambda$.

- [x] $E_0-\dfrac{\lambda^2}{E_0}$
- [ ] $E_0+\dfrac{\lambda^2}{E_0}$
- [ ] $E_0+\lambda$
- [ ] $E_0-\dfrac{\lambda^2}{2E_0}$
- [ ] $E_0-\dfrac{2\lambda^2}{E_0}$

# es
Considera un sistema de tres niveles descrito por el Hamiltoniano

$$\hat H=\begin{pmatrix}E_0&\lambda&0\\\lambda&2E_0&\lambda\\0&\lambda&3E_0\end{pmatrix},$$

donde $E_0>0$ y $\lambda$ son constantes reales con dimensión de energía y $|\lambda|\ll E_0$. Determina la energía del estado fundamental de este sistema con teoría de perturbaciones, hasta el orden más bajo distinto de cero en $\lambda$.

# pistas
1. Separa $\hat H$ en su parte diagonal y una perturbación con los términos en $\lambda$.
2. A primer orden, la corrección es el elemento diagonal de la perturbación. ¿Cuánto vale?
3. A segundo orden, suma $|W_{n1}|^2/(E_1^{(0)}-E_n^{(0)})$ sobre los otros niveles. ¿Con cuáles se conecta el fundamental?

# errores
1. Cambia el signo del denominador. La corrección de segundo orden siempre baja el nivel fundamental, porque los demás niveles están por encima.
2. Toma $\lambda$ como corrección de primer orden. Ese orden usa los elementos diagonales de la perturbación, y aquí son cero.
3. Usa la diferencia de energía con el tercer nivel, $2E_0$. El fundamental solo se conecta con el segundo, a una diferencia $E_0$.
4. Cuenta dos veces la corrección. El elemento entre el primer nivel y el tercero es cero, así que solo hay un término.

# solución
Separamos el Hamiltoniano en $\hat H_0$, diagonal, y la perturbación $\hat W$, con los términos en $\lambda$:

$$\hat H_0=\begin{pmatrix}E_0&0&0\\0&2E_0&0\\0&0&3E_0\end{pmatrix},\qquad\hat W=\begin{pmatrix}0&\lambda&0\\\lambda&0&\lambda\\0&\lambda&0\end{pmatrix}$$

El estado fundamental de $\hat H_0$ es el primero, $\ket1$, con energía $E_0$. No es degenerado.

**Primer orden.** Es el elemento diagonal de la perturbación:

$$E^{(1)}=\bra1\hat W\ket1=0$$

**Segundo orden.** Sumamos sobre los otros dos niveles:

$$E^{(2)}=\frac{|W_{21}|^2}{E_0-2E_0}+\frac{|W_{31}|^2}{E_0-3E_0}$$

Con $W_{21}=\lambda$ y $W_{31}=0$:

$$E^{(2)}=\frac{\lambda^2}{-E_0}+0=-\frac{\lambda^2}{E_0}$$

**Energía.**

$$E\approx E_0-\frac{\lambda^2}{E_0}$$

**Comprobación.** Con $E=E_0+\delta$, la ecuación $\det(\hat H-E)=0$ es

$$\begin{aligned}&-\delta(E_0-\delta)(2E_0-\delta)\\&+\lambda^2\delta-\lambda^2(2E_0-\delta)=0\end{aligned}$$

Para $\delta$ pequeño queda $-2E_0^2\delta-2E_0\lambda^2\approx0$, que da el mismo $\delta=-\lambda^2/E_0$.
