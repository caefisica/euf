---
title: "Dos niveles del oscilador: posición media y densidad en el tiempo"
topics: [oscilador, evolucion]
paper: true
---
# pt
Considere o caso de uma partícula quântica sujeita a um potencial harmônico de frequência $\omega$ centrado em $x=0$, cujo estado inicial seja dado pela função de onda normalizada

$$\Psi(x,0)=\alpha\psi_n(x)+\beta\psi_m(x),$$

onde $\alpha$ e $\beta$ são constantes reais, e $\psi_n(x)$ e $\psi_m(x)$ são duas das possíveis autofunções de energia, normalizadas (nesse problema as autofunções de energia podem ser escritas como funções reais).

Assinale abaixo a alternativa correta sobre o valor médio da posição $\langle\hat x\rangle_\Psi$ da partícula no estado $\Psi(x,0)$ e a probabilidade $P(x,t)dx$ de se encontrar a partícula entre $x$ e $x+dx$ no instante $t$.

- [x] $\langle\hat x\rangle_\Psi=2\alpha\beta\int_{-\infty}^{\infty}x\,\psi_n(x)\psi_m(x)\,dx$, $P(x,t)dx=(\alpha^2\psi_n^2(x)+\beta^2\psi_m^2(x)\allowbreak+2\alpha\beta\psi_n(x)\psi_m(x)\cos[(n-m)\omega t])dx$
- [ ] $\langle\hat x\rangle_\Psi=0$, $P(x,t)dx=(\alpha^2\psi_n^2(x)+\beta^2\psi_m^2(x)\allowbreak+2\alpha\beta\psi_n(x)\psi_m(x)\cos(\omega t))dx$
- [ ] $\langle\hat x\rangle_\Psi=0$, $P(x,t)dx=(\alpha^2\psi_n^2(x)+\beta^2\psi_m^2(x)\allowbreak+2\alpha\beta\psi_n(x)\psi_m(x)\cos[(n-m)\omega t])dx$
- [ ] $\langle\hat x\rangle_\Psi=\int_{-\infty}^{\infty}x(\alpha^2\psi_n^2(x)+\beta^2\psi_m^2(x)\allowbreak+2\alpha\beta\psi_n(x)\psi_m(x))dx$, $P(x,t)dx=(\alpha^2\psi_n^2(x)+\beta^2\psi_m^2(x)\allowbreak+2\alpha\beta\psi_n(x)\psi_m(x)\cos(\omega t))dx$
- [ ] $\langle\hat x\rangle_\Psi=\int_{-\infty}^{\infty}x(\alpha^2\psi_n^2(x)+\beta^2\psi_m^2(x)\allowbreak+2\alpha\beta\psi_n(x)\psi_m(x))dx$, $P(x,t)dx=\big(\alpha^2\psi_n^2(x)+\beta^2\psi_m^2(x)\big)dx$

# es
Considera una partícula cuántica en un potencial armónico de frecuencia $\omega$ centrado en $x=0$, cuyo estado inicial es la función de onda normalizada

$$\Psi(x,0)=\alpha\psi_n(x)+\beta\psi_m(x),$$

donde $\alpha$ y $\beta$ son constantes reales, y $\psi_n(x)$ y $\psi_m(x)$ son dos de las posibles autofunciones de energía, normalizadas, que en este problema se pueden escribir como funciones reales.

Marca la alternativa correcta sobre el valor medio de la posición $\langle\hat x\rangle_\Psi$ de la partícula en el estado $\Psi(x,0)$ y la probabilidad $P(x,t)dx$ de encontrar la partícula entre $x$ y $x+dx$ en el instante $t$.

# pistas
1. Cada autofunción se multiplica por $e^{-iE_nt/\hbar}$, con $E_n=\hbar\omega\left(n+\frac12\right)$. ¿Qué queda en el término cruzado de $\lvert\Psi\rvert^2$?
2. El potencial es par, así que $\psi_n^2$ y $\psi_m^2$ son funciones pares. ¿Cuánto vale la integral de $x$ por una función par?
3. El término cruzado $\psi_n\psi_m$ no tiene por qué ser par. No lo descartes.

# errores

1. La posición media no es cero en general: cuando $n$ y $m$ difieren en $1$, el término cruzado aporta. Además, la frecuencia es $(n-m)\omega$, no $\omega$.
2. $P(x,t)$ es correcta, pero la posición media no es cero en general. Se anula en cada autofunción por separado, no en el término cruzado.
3. La posición media es correcta, porque los términos que sobran se anulan. Falla $P(x,t)$: la frecuencia es $\frac{E_n-E_m}\hbar=(n-m)\omega$, no $\omega$.
4. La posición media es correcta, pero $P(x,t)$ pierde el término cruzado. Se suman las amplitudes y después se eleva al cuadrado, no al revés.

# solución
**La posición media en $t=0$.** La función de onda es real, así que

$$\langle\hat x\rangle_\Psi=\int_{-\infty}^\infty x\,(\alpha\psi_n+\beta\psi_m)^2\,\dd x$$

Se desarrolla el cuadrado:

$$\langle\hat x\rangle_\Psi=\alpha^2\int x\psi_n^2\,\dd x+\beta^2\int x\psi_m^2\,\dd x\allowbreak+2\alpha\beta\int x\psi_n\psi_m\,\dd x$$

El potencial es par y cada autofunción del oscilador es par o impar. Su cuadrado siempre es par, y $x\psi_n^2$ es impar. Las dos primeras integrales se anulan. La tercera no se anula en general:

$$\langle\hat x\rangle_\Psi=2\alpha\beta\int_{-\infty}^\infty x\,\psi_n\psi_m\,\dd x$$

**La evolución.** Cada autofunción de energía gana su propia fase:

$$\Psi(x,t)=\alpha\psi_ne^{-iE_nt/\hbar}+\beta\psi_me^{-iE_mt/\hbar}$$

con $E_n=\hbar\omega\left(n+\frac12\right)$.

**La densidad de probabilidad.** Es $P=\Psi^*\Psi$. Como $\alpha$, $\beta$, $\psi_n$ y $\psi_m$ son reales:

$$P(x,t)=\alpha^2\psi_n^2+\beta^2\psi_m^2+\alpha\beta\psi_n\psi_m\Big[e^{i(E_n-E_m)t/\hbar}\allowbreak+e^{-i(E_n-E_m)t/\hbar}\Big]$$

La suma de las dos exponenciales es el doble de un coseno. En la diferencia de energías se cancela el $\frac12$:

$$\frac{E_n-E_m}{\hbar}=(n-m)\omega$$

$$P(x,t)=\alpha^2\psi_n^2+\beta^2\psi_m^2\allowbreak+2\alpha\beta\psi_n\psi_m\cos[(n-m)\omega t]$$

**Comprobación.** En $t=0$ el coseno vale 1 y $P=(\alpha\psi_n+\beta\psi_m)^2=\Psi(x,0)^2$. Al integrar en $x$, el término cruzado se anula, porque las autofunciones son ortogonales, y queda $\alpha^2+\beta^2=1$ en todo instante.

**Un detalle de las opciones.** La integral que contiene toda la densidad también es una forma correcta de $\langle\hat x\rangle_\Psi$, porque los términos que sobran se anulan. Esas opciones fallan en $P(x,t)$: una tiene la frecuencia $\omega$ en lugar de $(n-m)\omega$ y la otra pierde el término cruzado. La integral de $x\psi_n\psi_m$ solo es distinta de cero cuando $n$ y $m$ difieren en 1, pero el enunciado pide la expresión general.
