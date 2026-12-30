---
title: Oscilador en superposición, derivada de ⟨p⟩
topics: [oscilador, evolucion]
paper: true
---
# pt
Considere uma partícula quântica de massa $m$ que realiza um movimento harmônico unidimensional com frequência angular $\omega$, representando-se por $\phi_n(x)$ as suas autofunções de energia ($n=0,1,2,\ldots$). Suponha que no instante $t=0$ a função de onda da partícula seja dada por

$$\psi(x,0)=\frac{1}{\sqrt2}\left[\phi_r(x)+\phi_s(x)\right],\quad\text{com }(r<s).$$

Sendo $\mean{p}$ o valor esperado do momentum linear da partícula, escolha a opção abaixo que apresenta corretamente o resultado de $\dfrac{\dd\mean{p}}{\dd t}$.

Relações que podem ser úteis:

$$\int_{-\infty}^{\infty}\dd x\,\phi_r^*(x)\,x\,\phi_s(x)$$

$$=\sqrt{\frac{\hbar}{2m\omega}}\left(\sqrt s\,\delta_{r,s-1}+\sqrt{s+1}\,\delta_{r,s+1}\right)$$

$$\int_{-\infty}^{\infty}\dd x\,\phi_r^*(x)\,p\,\phi_s(x)$$

$$=i\sqrt{\frac{m\hbar\omega}{2}}\left(-\sqrt s\,\delta_{r,s-1}+\sqrt{s+1}\,\delta_{r,s+1}\right)$$

- [x] $\dfrac{\dd\mean p}{\dd t}=-\sqrt{\dfrac{sm\hbar\omega^3}{2}}\,\cos\omega t\;\delta_{r,s-1}$
- [ ] $\dfrac{\dd\mean p}{\dd t}=0$ para quaisquer valores de $r$ e $s$.
- [ ] $\dfrac{\dd\mean p}{\dd t}=-\sqrt{\dfrac{sm\hbar\omega^3}{2}}\,\sen\omega t\;\delta_{r,s-1}$
- [ ] $\dfrac{\dd\mean p}{\dd t}=-\sqrt{\dfrac{sm\hbar\omega^3}{2}}\,\sen\omega t\;\delta_{r,s+1}$
- [ ] $\dfrac{\dd\mean p}{\dd t}=-\sqrt{\dfrac{sm\hbar\omega^3}{2}}\,\cos\omega t\;\delta_{r,s+1}$

# es
Considera una partícula cuántica de masa $m$ que realiza un movimiento armónico unidimensional con frecuencia angular $\omega$. Sus autofunciones de energía son $\phi_n(x)$ ($n=0,1,2,\ldots$). Supón que en el instante $t=0$ la función de onda de la partícula es

$$\psi(x,0)=\frac{1}{\sqrt2}\left[\phi_r(x)+\phi_s(x)\right],\quad\text{con }(r<s).$$

Si $\mean{p}$ es el valor esperado del momento lineal de la partícula, elige la opción que da correctamente el resultado de $\dfrac{\dd\mean{p}}{\dd t}$.

Relaciones que pueden ser útiles:

$$\int_{-\infty}^{\infty}\dd x\,\phi_r^*(x)\,x\,\phi_s(x)$$

$$=\sqrt{\frac{\hbar}{2m\omega}}\left(\sqrt s\,\delta_{r,s-1}+\sqrt{s+1}\,\delta_{r,s+1}\right)$$

$$\int_{-\infty}^{\infty}\dd x\,\phi_r^*(x)\,p\,\phi_s(x)$$

$$=i\sqrt{\frac{m\hbar\omega}{2}}\left(-\sqrt s\,\delta_{r,s-1}+\sqrt{s+1}\,\delta_{r,s+1}\right)$$

- [x] $\dfrac{\dd\mean p}{\dd t}=-\sqrt{\dfrac{sm\hbar\omega^3}{2}}\,\cos\omega t\;\delta_{r,s-1}$
- [ ] $\dfrac{\dd\mean p}{\dd t}=0$ para cualquier valor de $r$ y $s$.
- [ ] $\dfrac{\dd\mean p}{\dd t}=-\sqrt{\dfrac{sm\hbar\omega^3}{2}}\,\sen\omega t\;\delta_{r,s-1}$
- [ ] $\dfrac{\dd\mean p}{\dd t}=-\sqrt{\dfrac{sm\hbar\omega^3}{2}}\,\sen\omega t\;\delta_{r,s+1}$
- [ ] $\dfrac{\dd\mean p}{\dd t}=-\sqrt{\dfrac{sm\hbar\omega^3}{2}}\,\cos\omega t\;\delta_{r,s+1}$

# pistas
1. Teorema de Ehrenfest: en el oscilador, los valores esperados cumplen las ecuaciones clásicas. $\dd\mean p/\dd t=-m\omega^2\mean x$.
2. Escribe $\psi(x,t)$ con las fases $e^{-iE_rt/\hbar}$ y $e^{-iE_st/\hbar}$. En $\mean x$ solo sobreviven los términos cruzados.
3. Como $r<s$, una de las dos deltas nunca se cumple. ¿Cuál?

# errores

1. Solo es cero si los niveles no son vecinos. Con $s=r+1$, $\mean p$ oscila con frecuencia $\omega$.
2. El seno es la forma de $\mean p$. Al derivar respecto del tiempo queda el coseno.
3. Tiene dos errores: el seno es la forma de $\mean p$, no de su derivada, y $\delta_{r,s+1}$ exige $r>s$, contra el enunciado.
4. $\delta_{r,s+1}$ exige $r=s+1$, y el enunciado dice que $r<s$. El término que queda es $\delta_{r,s-1}$.

# solución
Se calcula $\mean x$ en función del tiempo. La derivada de $\mean p$ sale después con el teorema de Ehrenfest.

**Evolución del estado.** Cada autofunción gana su fase, con $E_n=\hbar\omega(n+\frac12)$:

$$\psi(x,t)=\frac{1}{\sqrt2}\left[e^{-iE_rt/\hbar}\phi_r+e^{-iE_st/\hbar}\phi_s\right]$$

**Valor esperado de $x$.** En $\int\psi^*x\,\psi\,\dd x$ hay cuatro términos. Llamamos $x_{rs}=\int\phi_r^*\,x\,\phi_s\,\dd x$:

- $x_{rr}$ y $x_{ss}$ son cero. En la relación dada, con los dos índices iguales las dos deltas se anulan.
- Los otros dos son cruzados. Uno lleva $x_{rs}\,e^{-i(E_s-E_r)t/\hbar}$, y el otro es su conjugado.

Un número más su conjugado es el doble de su parte real. Con el factor $1/2$ de $\psi^*\psi$ y $x_{rs}$ real,

$$\mean x=\frac12\cdot2x_{rs}\cos\frac{(E_s-E_r)t}{\hbar}$$

$$\mean x=x_{rs}\cos\frac{(E_s-E_r)t}{\hbar}$$

**Qué delta queda.** Como $r<s$, $\delta_{r,s+1}$ es siempre cero. Solo hay resultado si $r=s-1$. En ese caso $E_s-E_r=\hbar\omega$, y la relación dada tiene un solo término:

$$x_{rs}=\sqrt{\frac{\hbar}{2m\omega}}\,\sqrt s\;\delta_{r,s-1}=\sqrt{\frac{s\hbar}{2m\omega}}\;\delta_{r,s-1}$$

$$\mean x=\sqrt{\frac{s\hbar}{2m\omega}}\,\cos\omega t\;\delta_{r,s-1}$$

**Teorema de Ehrenfest.** La derivada de $\mean p$ es el valor esperado de la fuerza, $-\dd V/\dd x$. Con $V=\frac12m\omega^2x^2$, la fuerza es $-m\omega^2x$:

$$\frac{\dd\mean p}{\dd t}=-m\omega^2\mean x$$

Se reemplaza $\mean x$:

$$\frac{\dd\mean p}{\dd t}=-m\omega^2\sqrt{\frac{s\hbar}{2m\omega}}\,\cos\omega t\;\delta_{r,s-1}$$

Al meter $m\omega^2$ en la raíz entra como $m^2\omega^4$, y se simplifica con $m\omega$:

$$\frac{\dd\mean p}{\dd t}=-\sqrt{\frac{sm\hbar\omega^3}{2}}\,\cos\omega t\;\delta_{r,s-1}$$

**Comprobación.** De $\mean p=m\,\dd\mean x/\dd t$ sale $\mean p=-\sqrt{sm\hbar\omega/2}\,\sen\omega t\;\delta_{r,s-1}$. Al derivar aparece otra vez el coseno, con el mismo coeficiente.

**Error común.** Elegir el seno. Es la forma de $\mean p$, no la de su derivada. Y $\delta_{r,s+1}$ pide $r>s$, que contradice el enunciado.
