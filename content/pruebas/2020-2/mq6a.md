---
title: Paquete de ondas bajo una fuerza constante
topics: [evolucion, formalismo]
paper: true
---
# pt
Suponha que a função de onda de uma partícula de massa $m$ na presença de um potencial dependente da posição $V(x)$ seja dada por

$$\begin{aligned}\psi(x,t)=&\left(\frac1{2\pi\sigma^2}\right)^{1/4}\sqrt{\frac1{1+\frac{i\hbar t}{2m\sigma^2}}}\\&\times\ee^{-i\frac t\hbar\left(-Fx+\frac{F^2t^2}{6m}\right)}\\&\times\exp\left(-\frac{\left(x-\frac{Ft^2}{2m}\right)^2}{4\left(\sigma^2+\frac{i\hbar t}{2m}\right)}\right),\end{aligned}$$

onde $\sigma$ e $F$ são constantes físicas reais, e $i=\sqrt{-1}$.

Analise as seguintes afirmações sobre esse sistema e identifique abaixo a alternativa correta.

I. O valor da energia da partícula em função da posição e do tempo é dado por $E=-Fx+\dfrac{F^2t^2}{6m}$.
II. O valor esperado do momentum linear da partícula no instante $t=0$ é zero.
III. A probabilidade de se encontrar a partícula no intervalo entre $x$ e $x+\dd x$ é dada por $\left(\dfrac1{2\pi\sigma^2}\right)^{1/2}\left(1+\left(\dfrac{\hbar t}{2m\sigma^2}\right)^2\right)^{-1}$.

- [x] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações I e II estão corretas.
- [ ] Apenas as afirmações I e III estão corretas.

# es
La función de onda de una partícula de masa $m$ en presencia de un potencial $V(x)$ que depende de la posición es

$$\begin{aligned}\psi(x,t)=&\left(\frac1{2\pi\sigma^2}\right)^{1/4}\sqrt{\frac1{1+\frac{i\hbar t}{2m\sigma^2}}}\\&\times\ee^{-i\frac t\hbar\left(-Fx+\frac{F^2t^2}{6m}\right)}\\&\times\exp\left(-\frac{\left(x-\frac{Ft^2}{2m}\right)^2}{4\left(\sigma^2+\frac{i\hbar t}{2m}\right)}\right),\end{aligned}$$

donde $\sigma$ y $F$ son constantes físicas reales, e $i=\sqrt{-1}$.

Analiza las siguientes afirmaciones sobre este sistema e identifica la alternativa correcta.

I. El valor de la energía de la partícula en función de la posición y del tiempo es $E=-Fx+\dfrac{F^2t^2}{6m}$.
II. El valor esperado del momento lineal de la partícula en el instante $t=0$ es cero.
III. La probabilidad de encontrar la partícula en el intervalo entre $x$ y $x+\dd x$ es $\left(\dfrac1{2\pi\sigma^2}\right)^{1/2}\left(1+\left(\dfrac{\hbar t}{2m\sigma^2}\right)^2\right)^{-1}$.

- [x] Solo la afirmación II es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. Que la fase tenga la forma $\ee^{-iEt/\hbar}$ no alcanza para que $E$ sea la energía. ¿Puede depender de $x$ y de $t$ la energía de un estado estacionario?
2. Pon $t=0$. ¿La función que queda es real?
3. La densidad de probabilidad de un paquete debe tender a cero lejos de su centro. ¿La expresión de III depende de $x$?

# errores

1. La I es falsa: esa expresión es parte de la fase, y la energía no es una función de $x$ y $t$. Además, falta la II.
2. La III es falsa: le falta la gaussiana en $x$, así que daría la misma probabilidad en todas partes. Además, falta la II.
3. La I es falsa: esa expresión es parte de la fase de la onda. El estado no tiene una energía definida, solo un valor medio.
4. Las dos son falsas: la I toma parte de la fase como si fuera la energía, y a la III le falta la gaussiana en $x$. Falta la II: en $t=0$ la función de onda es real, y el momento medio es cero.

# solución
**Afirmación I: falsa.** Solo un estado estacionario tiene una energía definida $E$. Su función de onda es $\phi(x)\,\ee^{-iEt/\hbar}$, con $E$ constante y $|\psi|^2$ fija en el tiempo. Aquí el centro del paquete está en $x=\dfrac{Ft^2}{2m}$ y se mueve. El estado no es estacionario, es una mezcla de energías, y el factor que acompaña a $-it/\hbar$ en la fase no es la energía.

**Afirmación II: verdadera.** En $t=0$ la fase vale 1 y queda

$$\psi(x,0)=\left(\frac1{2\pi\sigma^2}\right)^{1/4}\ee^{-x^2/(4\sigma^2)}$$

Es real. Para una función real que se anula en el infinito,

$$\mean p=-i\hbar\int\psi\,\frac{\dd\psi}{\dd x}\,\dd x=-\frac{i\hbar}2\Big[\psi^2\Big]_{-\infty}^{\infty}=0$$

**Afirmación III: falsa.** La probabilidad es $|\psi|^2\,\dd x$. Se llama $\tau=\dfrac{\hbar t}{2m\sigma^2}$. La fase con $F$ tiene módulo 1 y desaparece. El módulo al cuadrado de la raíz es

$$\left|\frac1{1+i\tau}\right|=\frac1{\sqrt{1+\tau^2}}$$

En la gaussiana, el módulo al cuadrado duplica la parte real del exponente. El denominador es $4\sigma^2(1+i\tau)$, y

$$\mathrm{Re}\,\frac1{1+i\tau}=\mathrm{Re}\,\frac{1-i\tau}{1+\tau^2}=\frac1{1+\tau^2}$$

La densidad completa es

$$|\psi|^2=\frac{1}{\sqrt{2\pi\sigma^2(1+\tau^2)}}\exp\left[-\frac{\left(x-\frac{Ft^2}{2m}\right)^2}{2\sigma^2(1+\tau^2)}\right]$$

A la expresión de III le falta la exponencial, y no depende de $x$. Además, su exponente es $-1$ y debe ser $-\frac12$.

**Comprobación.** El centro $\dfrac{Ft^2}{2m}$ es el movimiento de una partícula clásica que sale del reposo con fuerza $F$, así que el potencial es $V=-Fx$. Con $\mean p=Ft$ se obtiene $\mean p=0$ en $t=0$, como en II. Y la energía media debe ser constante:

$$\mean E=\frac{\mean{p^2}}{2m}-F\mean x$$

Con $\mean{p^2}=(Ft)^2+\dfrac{\hbar^2}{4\sigma^2}$ y $\mean x=\dfrac{Ft^2}{2m}$, los términos con $t^2$ se cancelan y queda $\dfrac{\hbar^2}{8m\sigma^2}$.

**Atajo.** Una probabilidad que no depende de $x$ no puede sumar 1 en toda la recta. III se descarta sin calcular.
