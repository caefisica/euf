---
title: Un edificio calentado con el calor de un río
topics: [ciclos]
paper: true
---
# pt
Um edifício é aquecido, e mantido a uma temperatura $T$, por meio de uma bomba de calor ideal que usa um rio à temperatura $T_0<T$ como fonte de calor. A bomba de calor consome uma potência $P$ (trabalho $W$ por ciclo) e o edifício perde calor para o ambiente a uma taxa $\alpha(T-T_0)$, onde $\alpha$ é uma constante positiva. Considerando que a bomba de calor opere de forma cíclica como uma máquina de Carnot, a expressão para a máxima temperatura em que o prédio pode ser mantido é dada por:

- [x] $T=T_0+\dfrac{P}{2\alpha}\left(1+\sqrt{1+4\alpha T_0/P}\right)$
- [ ] $T=T_0+\dfrac{P}{\alpha}\left(1+\sqrt{1+\alpha T_0/P}\right)$
- [ ] $T=T_0+\dfrac{P}{2\alpha}\left(1+\sqrt{1-2\alpha T_0/P}\right)$
- [ ] $T=T_0+\dfrac{2P}{\alpha}\left(1+\sqrt{1+\alpha T_0/P}\right)$
- [ ] $T=T_0+\dfrac{2P}{\alpha}\left(1+\sqrt{1-2\alpha T_0/P}\right)$

# es
Un edificio se calienta, y se mantiene a una temperatura $T$, con una bomba de calor ideal que usa un río a temperatura $T_0<T$ como fuente de calor. La bomba de calor consume una potencia $P$ (trabajo $W$ por ciclo) y el edificio pierde calor hacia el ambiente a una tasa $\alpha(T-T_0)$, donde $\alpha$ es una constante positiva. Si la bomba de calor opera de forma cíclica como una máquina de Carnot, la máxima temperatura a la que se puede mantener el edificio es:

# pistas
1. En régimen estable, el calor que la bomba entrega por segundo es igual al que el edificio pierde por segundo.
2. En un ciclo de Carnot $\dfrac{Q_T}{T}=\dfrac{Q_0}{T_0}$, y además $Q_T=Q_0+W$. Despeja $Q_T$ en función de $W$.
3. Llama $x=T-T_0$. Te queda una ecuación de segundo grado en $x$.

# errores

1. Duplica el término lineal de la ecuación. Con $T_0\to0$ el río no aporta calor y debe quedar $T-T_0=\frac P\alpha$, pero esta da $\frac{2P}\alpha$.
2. Con $T_0>\frac P{2\alpha}$ la raíz sería de un número negativo, y el edificio siempre alcanza una temperatura. El término dentro de la raíz suma.
3. Con $T_0\to0$ el río no aporta calor y debe quedar $T-T_0=\frac P\alpha$. Esta da $\frac{4P}\alpha$, cuatro veces la potencia disponible.
4. Con $T_0>\frac P{2\alpha}$ la raíz sería de un número negativo. Además, con $T_0\to0$ da $\frac{4P}\alpha$, cuando debe quedar $\frac P\alpha$.

# solución
**El balance.** La temperatura $T$ se mantiene cuando el calor que la bomba entrega por segundo compensa el que el edificio pierde por segundo, $\alpha(T-T_0)$.

**El ciclo de Carnot.** La bomba toma $Q_0$ del río, a $T_0$, recibe el trabajo $W$ y entrega $Q_T$ al edificio, a $T$. En un ciclo reversible la entropía total no cambia, y eso da

$$\frac{Q_T}{T}=\frac{Q_0}{T_0}\quad\Rightarrow\quad Q_0=Q_T\frac{T_0}{T}$$

La conservación de la energía en el ciclo da el trabajo:

$$W=Q_T-Q_0=Q_T\left(1-\frac{T_0}T\right)=Q_T\frac{T-T_0}T$$

Se despeja el calor intercambiado con el edificio:

$$Q_T=\frac{T}{T-T_0}\,W$$

**La ecuación para la temperatura.** Por unidad de tiempo, $W$ es la potencia $P$. El balance queda

$$\frac{T}{T-T_0}\,P=\alpha(T-T_0)$$

Se define $x=T-T_0$, que es positiva, y se escribe $T=T_0+x$:

$$P(T_0+x)=\alpha x^2\quad\Rightarrow\quad\alpha x^2-Px-PT_0=0$$

La fórmula de la ecuación de segundo grado da

$$x=\frac{P\pm\sqrt{P^2+4\alpha PT_0}}{2\alpha}$$

La raíz cuadrada es mayor que $P$. Con el signo negativo saldría $x<0$, así que vale el positivo. Se saca $P$ de la raíz, con $\sqrt{P^2+4\alpha PT_0}=P\sqrt{1+4\alpha T_0/P}$:

$$x=\frac{P}{2\alpha}\left(1+\sqrt{1+\frac{4\alpha T_0}P}\right)$$

**El resultado.** Con $T=T_0+x$:

$$T=T_0+\frac{P}{2\alpha}\left(1+\sqrt{1+\frac{4\alpha T_0}{P}}\right)$$

**Comprobación.** Una estufa eléctrica entrega solo $P$ y daría $x=\frac P\alpha$. La bomba da más, porque la raíz es mayor que 1. Y cuando $P\to0$, $x\to0$: sin potencia, el edificio queda a la temperatura del río.

**Un detalle del enunciado.** Se habla de temperatura máxima porque el ciclo de Carnot es el que más calor entrega con el mismo trabajo. Cualquier bomba real, con la misma $P$, mantiene una temperatura menor.
