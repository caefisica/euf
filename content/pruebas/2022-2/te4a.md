---
title: Una máquina entre 27 °C y 327 °C
topics: [ciclos]
paper: true
---
# pt
Uma máquina térmica pode operar como motor ou como refrigerador, e está conectada a dois reservatórios térmicos, um à temperatura de $27{,}0$ °C (“reservatório frio”) e o outro à temperatura de $327$ °C (“reservatório quente”). É correto afirmar, para esta máquina térmica:

- [x] Quando funcionando como refrigerador, a máquina pode ter um coeficiente de desempenho de 100%.
- [ ] Quando funcionando como motor e recebendo, a cada ciclo, $1{,}00\un{kJ}$ de calor do reservatório quente, a máquina pode produzir $550\un{J}$ de trabalho útil por ciclo.
- [ ] Quando funcionando como motor e entregando, a cada ciclo, $500\un{J}$ de calor para o reservatório frio, a máquina pode produzir $550\un{J}$ de trabalho útil por ciclo.
- [ ] Quando funcionando como refrigerador, a máquina pode retirar do reservatório frio, a cada ciclo, $600\un{J}$ de calor, caso entregue $1{,}00\un{kJ}$ de calor por ciclo para o reservatório quente.
- [ ] A eficiência da máquina quando operando como motor não pode ser maior do que 40,0%.

# es
Una máquina térmica puede operar como motor o como refrigerador, y está conectada a dos depósitos térmicos, uno a la temperatura de $27{,}0$ °C (“depósito frío”) y el otro a la temperatura de $327$ °C (“depósito caliente”). Es correcto afirmar, para esta máquina térmica:

- [x] Cuando funciona como refrigerador, la máquina puede tener un coeficiente de desempeño de 100%.
- [ ] Cuando funciona como motor y recibe, en cada ciclo, $1{,}00\un{kJ}$ de calor del depósito caliente, la máquina puede producir $550\un{J}$ de trabajo útil por ciclo.
- [ ] Cuando funciona como motor y entrega, en cada ciclo, $500\un{J}$ de calor al depósito frío, la máquina puede producir $550\un{J}$ de trabajo útil por ciclo.
- [ ] Cuando funciona como refrigerador, la máquina puede retirar del depósito frío, en cada ciclo, $600\un{J}$ de calor, si entrega $1{,}00\un{kJ}$ de calor por ciclo al depósito caliente.
- [ ] La eficiencia de la máquina cuando opera como motor no puede ser mayor que 40,0%.

# pistas
1. Pasa las temperaturas a kelvin. El límite lo pone el ciclo reversible de Carnot.
2. Como motor, $\eta=\dfrac{W}{Q_q}\le1-\dfrac{T_f}{T_q}$. Como refrigerador, $K=\dfrac{Q_f}{W}\le\dfrac{T_f}{T_q-T_f}$.
3. Cuando una alternativa da calores, usa $Q_q=Q_f+W$ para hallar lo que falta y compáralo con el límite.

# errores

1. Sería una eficiencia de 55%, y el máximo es $1-\frac{300}{600}=50\%$. Con las temperaturas en °C saldría 92% y parecería posible.
2. Recibiría $1050\un{J}$, y la eficiencia sería de 52%. El máximo es 50%, que con $500\un{J}$ entregados da $500\un{J}$ de trabajo.
3. Gastaría $400\un{J}$ de trabajo, y su coeficiente sería $\frac{600}{400}=1{,}5$. El máximo entre estas temperaturas es $1{,}0$.
4. El límite es el de Carnot, $1-\frac{300}{600}=50\%$, así que la eficiencia sí puede pasar de 40%.

# solución
La segunda ley fija el mejor desempeño posible entre dos temperaturas. Lo alcanza la máquina reversible, la de Carnot. Una afirmación es posible si no pasa de ese límite.

**Notación.** $Q_q$ es el calor que se intercambia con el depósito caliente, $Q_f$ el que se intercambia con el frío y $W$ el trabajo, los tres positivos y por ciclo. La energía interna vuelve a su valor al cerrar el ciclo, así que en los dos modos

$$Q_q=Q_f+W$$

Las temperaturas van en kelvin: $T_f=27+273=300\un{K}$ y $T_q=327+273=600\un{K}$.

**Límite del motor.** La eficiencia es el trabajo obtenido entre el calor recibido, $\eta=W/Q_q=1-Q_f/Q_q$. En el ciclo reversible la entropía total no cambia, $Q_f/T_f=Q_q/T_q$, y por eso $Q_f/Q_q=T_f/T_q$:

$$\eta_{\text{máx}}=1-\frac{T_f}{T_q}=1-\frac{300}{600}=0{,}50$$

**Límite del refrigerador.** El coeficiente de desempeño es el calor extraído del frío entre el trabajo gastado, $K=Q_f/W=Q_f/(Q_q-Q_f)$. Con la misma igualdad $Q_q/Q_f=T_q/T_f$,

$$K_{\text{máx}}=\frac{1}{T_q/T_f-1}=\frac{T_f}{T_q-T_f}$$

$$K_{\text{máx}}=\frac{300}{600-300}=1{,}0$$

**Cada afirmación.**

- **Coeficiente de desempeño de 100%:** es $K=1{,}0$, justo el valor máximo. Es posible, en el límite reversible. **Correcta.**
- **Motor con $Q_q=1000\un{J}$ y $W=550\un{J}$:** $\eta=550/1000=0{,}55>0{,}50$. Imposible.
- **Motor con $Q_f=500\un{J}$ y $W=550\un{J}$:** $Q_q=500+550=1050\un{J}$ y $\eta=550/1050\approx0{,}52>0{,}50$. Imposible.
- **Refrigerador con $Q_f=600\un{J}$ y $Q_q=1000\un{J}$:** $W=1000-600=400\un{J}$ y $K=600/400=1{,}5>1{,}0$. Imposible.
- **Eficiencia nunca mayor que 40,0%:** falsa, porque el límite es 50%.

**Comprobación.** En un refrigerador reversible la entropía total no cambia: $Q_f/300=Q_q/600$. Entonces $Q_q=2Q_f$ y $W=Q_f$, es decir, $K=1$.

**Error común.** Creer que un coeficiente de desempeño de 100% viola la segunda ley, como lo haría una eficiencia de 100%. $K$ no es una eficiencia y puede incluso pasar de 1.
