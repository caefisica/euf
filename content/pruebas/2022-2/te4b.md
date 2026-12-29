---
title: Una máquina entre 27 °C y 227 °C
topics: [ciclos]
paper: true
---
# pt
Uma máquina térmica pode operar como motor ou como refrigerador, e está conectada a dois reservatórios térmicos, um à temperatura de $27{,}0$ °C (“reservatório frio”) e o outro à temperatura de $227$ °C (“reservatório quente”). É correto afirmar, para esta máquina térmica:

- [x] O máximo coeficiente de desempenho da máquina quando operando como refrigerador é de 150%.
- [ ] Quando funcionando como motor, a máquina não pode ter uma eficiência maior do que 35,0%.
- [ ] Quando funcionando como motor e recebendo, a cada ciclo, $1{,}00\un{kJ}$ de calor do reservatório quente, a máquina pode produzir $450\un{J}$ de trabalho útil por ciclo.
- [ ] Quando funcionando como motor e entregando, a cada ciclo, $500\un{J}$ de calor para o reservatório frio, a máquina pode produzir $700\un{J}$ de trabalho útil.
- [ ] Quando funcionando como refrigerador, a máquina pode retirar do reservatório frio $800\un{J}$ de calor, caso entregue $1{,}00\un{kJ}$ de calor para o reservatório quente.

# es
Una máquina térmica puede operar como motor o como refrigerador, y está conectada a dos depósitos térmicos, uno a la temperatura de $27{,}0$ °C (“depósito frío”) y el otro a la temperatura de $227$ °C (“depósito caliente”). Es correcto afirmar, para esta máquina térmica:

- [x] El máximo coeficiente de desempeño de la máquina cuando opera como refrigerador es de 150%.
- [ ] Cuando funciona como motor, la máquina no puede tener una eficiencia mayor que 35,0%.
- [ ] Cuando funciona como motor y recibe, en cada ciclo, $1{,}00\un{kJ}$ de calor del depósito caliente, la máquina puede producir $450\un{J}$ de trabajo útil por ciclo.
- [ ] Cuando funciona como motor y entrega, en cada ciclo, $500\un{J}$ de calor al depósito frío, la máquina puede producir $700\un{J}$ de trabajo útil.
- [ ] Cuando funciona como refrigerador, la máquina puede retirar del depósito frío $800\un{J}$ de calor, si entrega $1{,}00\un{kJ}$ de calor al depósito caliente.

# pistas
1. Pasa las temperaturas a kelvin. El límite lo pone el ciclo reversible de Carnot.
2. Como motor, $\eta=\dfrac{W}{Q_q}\le1-\dfrac{T_f}{T_q}$. Como refrigerador, $K=\dfrac{Q_f}{W}\le\dfrac{T_f}{T_q-T_f}$.
3. Cuando una alternativa da calores, usa $Q_q=Q_f+W$ para hallar lo que falta y compáralo con el límite.

# errores

1. El límite es el de Carnot, $1-\frac{300}{500}=40\%$, así que la eficiencia sí puede pasar de 35%.
2. Sería una eficiencia de 45%, y el máximo es 40%. Con las temperaturas en °C saldría 88% y parecería posible.
3. Recibiría $1200\un{J}$, y la eficiencia sería de 58%. El máximo es 40%.
4. Gastaría $200\un{J}$ de trabajo, y su coeficiente sería $\frac{800}{200}=4$. El máximo entre estas temperaturas es $1{,}5$.

# solución
La segunda ley fija el mejor desempeño posible entre dos temperaturas. Lo alcanza la máquina reversible, la de Carnot. Una afirmación es posible si no pasa de ese límite.

**Notación.** $Q_q$ es el calor que se intercambia con el depósito caliente, $Q_f$ el que se intercambia con el frío y $W$ el trabajo, los tres positivos y por ciclo. La energía interna vuelve a su valor al cerrar el ciclo, así que en los dos modos

$$Q_q=Q_f+W$$

Las temperaturas van en kelvin: $T_f=27+273=300\un{K}$ y $T_q=227+273=500\un{K}$.

**Límite del motor.** La eficiencia es el trabajo obtenido entre el calor recibido, $\eta=W/Q_q=1-Q_f/Q_q$. En el ciclo reversible la entropía total no cambia, $Q_f/T_f=Q_q/T_q$, y por eso $Q_f/Q_q=T_f/T_q$:

$$\eta_{\text{máx}}=1-\frac{T_f}{T_q}=1-\frac{300}{500}=0{,}40$$

**Límite del refrigerador.** El coeficiente de desempeño es el calor extraído del frío entre el trabajo gastado, $K=Q_f/W=Q_f/(Q_q-Q_f)$. Con la misma igualdad $Q_q/Q_f=T_q/T_f$,

$$K_{\text{máx}}=\frac{1}{T_q/T_f-1}=\frac{T_f}{T_q-T_f}$$

$$K_{\text{máx}}=\frac{300}{500-300}=1{,}5$$

**Cada afirmación.**

- **Coeficiente de desempeño máximo de 150%:** es $K_{\text{máx}}=1{,}5$. **Correcta.**
- **Eficiencia nunca mayor que 35,0%:** falsa, porque el límite es 40%.
- **Motor con $Q_q=1000\un{J}$ y $W=450\un{J}$:** $\eta=450/1000=0{,}45>0{,}40$. Imposible.
- **Motor con $Q_f=500\un{J}$ y $W=700\un{J}$:** $Q_q=500+700=1200\un{J}$ y $\eta=700/1200\approx0{,}58>0{,}40$. Imposible.
- **Refrigerador con $Q_f=800\un{J}$ y $Q_q=1000\un{J}$:** $W=1000-800=200\un{J}$ y $K=800/200=4{,}0>1{,}5$. Imposible.

**Comprobación.** En un refrigerador reversible la entropía total no cambia: $Q_f/300=Q_q/500$. Si $Q_f=300\un{J}$, entonces $Q_q=500\un{J}$, $W=200\un{J}$ y $K=1{,}5$.

**Error común.** Descartar 150% por ser mayor que 100%. El coeficiente de desempeño compara el calor extraído con el trabajo gastado, y puede pasar de 1. La que nunca llega a 1 es la eficiencia del motor.
