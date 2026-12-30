---
title: Un edificio enfriado con aire acondicionado ideal
topics: [ciclos]
paper: true
---
# pt
Um edifício é refrigerado, mantido a uma temperatura $T$, por meio de um aparelho de ar-condicionado ideal que usa um corpo massivo à temperatura $T_0>T$ como absorvedor de calor. O aparelho de ar-condicionado consome uma potência $P$ (trabalho $W$ por ciclo) e o edifício recebe uma quantidade de calor do ambiente a uma taxa $\alpha(T_0-T)$, onde $\alpha$ é uma constante positiva. Considerando que o aparelho de ar-condicionado opere de forma cíclica como uma máquina de Carnot, a expressão para a mínima temperatura em que o prédio pode ser mantido é dada por:

- [x] $T=T_0+\dfrac{P}{2\alpha}\left(1-\sqrt{1+4\alpha T_0/P}\right)$
- [ ] $T=T_0+\dfrac{P}{\alpha}\left(1-\sqrt{1+\alpha T_0/P}\right)$
- [ ] $T=T_0+\dfrac{P}{2\alpha}\left(1-\sqrt{1-2\alpha T_0/P}\right)$
- [ ] $T=T_0+\dfrac{2P}{\alpha}\left(1-\sqrt{1+\alpha T_0/P}\right)$
- [ ] $T=T_0+\dfrac{2P}{\alpha}\left(1-\sqrt{1-2\alpha T_0/P}\right)$

# es
Un edificio se enfría, y se mantiene a una temperatura $T$, con un aparato de aire acondicionado ideal que usa un cuerpo masivo a temperatura $T_0>T$ como absorbedor de calor. El aire acondicionado consume una potencia $P$ (trabajo $W$ por ciclo) y el edificio recibe calor del ambiente a una tasa $\alpha(T_0-T)$, donde $\alpha$ es una constante positiva. Si el aire acondicionado opera de forma cíclica como una máquina de Carnot, la mínima temperatura a la que se puede mantener el edificio es:

# pistas
1. En régimen estable, el calor que el aparato extrae por segundo es igual al que el edificio recibe por segundo.
2. En un ciclo de Carnot $\dfrac{Q_T}{T}=\dfrac{Q_0}{T_0}$, y además $Q_0=Q_T+W$. Despeja $Q_T$, el calor extraído, en función de $W$.
3. Llama $y=T_0-T$. Te queda una ecuación de segundo grado en $y$.

# errores

1. Duplica el término lineal de la ecuación. Con una potencia enorme $T$ solo bajaría hasta $\frac{T_0}2$, y un aparato ideal puede acercarse a cero.
2. El signo dentro de la raíz es incorrecto. La raíz sería menor que $1$ y saldría $T>T_0$: el aparato calentaría el edificio.
3. Con una potencia pequeña, $\alpha(T_0-T)^2\approx PT_0$. Esta fórmula da $4PT_0$, es decir, enfría el doble de lo que permite Carnot.
4. El signo dentro de la raíz es incorrecto. La raíz sería menor que $1$ y saldría $T>T_0$: el aparato calentaría el edificio.

# solución
**El balance.** La temperatura $T$ se mantiene cuando el calor que el aparato extrae por segundo compensa el que entra por segundo, $\alpha(T_0-T)$.

**El ciclo de Carnot.** El aparato toma $Q_T$ del edificio, a $T$, recibe el trabajo $W$ y entrega $Q_0$ al cuerpo masivo, a $T_0$. En un ciclo reversible la entropía total no cambia, y eso da

$$\frac{Q_T}{T}=\frac{Q_0}{T_0}\quad\Rightarrow\quad Q_0=Q_T\frac{T_0}{T}$$

La conservación de la energía en el ciclo da el trabajo:

$$W=Q_0-Q_T=Q_T\left(\frac{T_0}T-1\right)=Q_T\frac{T_0-T}T$$

Se despeja el calor intercambiado con el edificio:

$$Q_T=\frac{T}{T_0-T}\,W$$

**La ecuación para la temperatura.** Por unidad de tiempo, $W$ es la potencia $P$. El balance queda

$$\frac{T}{T_0-T}\,P=\alpha(T_0-T)$$

Se define $x=T_0-T$, que es positiva, y se escribe $T=T_0-x$:

$$P(T_0-x)=\alpha x^2\quad\Rightarrow\quad\alpha x^2+Px-PT_0=0$$

La fórmula de la ecuación de segundo grado da

$$x=\frac{-P\pm\sqrt{P^2+4\alpha PT_0}}{2\alpha}$$

La raíz cuadrada es mayor que $P$. Con el signo negativo saldría $x<0$, así que vale el positivo. Se saca $P$ de la raíz, con $\sqrt{P^2+4\alpha PT_0}=P\sqrt{1+4\alpha T_0/P}$:

$$x=\frac{P}{2\alpha}\left(-1+\sqrt{1+\frac{4\alpha T_0}P}\right)$$

**El resultado.** Con $T=T_0-x$ cambian los signos del paréntesis:

$$T=T_0+\frac{P}{2\alpha}\left(1-\sqrt{1+\frac{4\alpha T_0}{P}}\right)$$

**Comprobación.** Cuando $P\to0$, $\alpha x^2=P(T_0-x)\to0$ y $T\to T_0$: sin potencia no se enfría. Cuando $P\to\infty$, la misma ecuación pide $T_0-x\to0$, es decir, $T\to0$: la temperatura se acerca al cero absoluto, pero nunca es negativa.

**Un detalle del enunciado.** Se habla de temperatura mínima porque el ciclo de Carnot es el que más calor extrae con el mismo trabajo. Cualquier aparato real, con la misma $P$, mantiene una temperatura mayor.
