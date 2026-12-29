---
title: ¿Puede una señal unir estos eventos?
topics: [relatividad]
paper: false
---
# pt
Considere as coordenadas espaciais e temporais dos eventos abaixo.

1. Evento A: $t_A=0$, $x_A=0$.
2. Evento B: $t_B=1\,\mu\text{s}$, $x_B=600\un{m}$.
3. Evento C: $t_C=2\,\mu\text{s}$, $x_C=400\un{m}$.
4. Evento D: $t_D=4\,\mu\text{s}$, $x_D=700\un{m}$.

Entre as alternativas abaixo, assinale aquela em que é fisicamente impossível haver uma relação causal entre o par de eventos indicado.

- [x] A e B
- [ ] B e D
- [ ] B e C
- [ ] C e D
- [ ] A e D

# es
Considera las coordenadas espaciales y temporales de los siguientes eventos.

1. Evento A: $t_A=0$, $x_A=0$.
2. Evento B: $t_B=1\,\mu\text{s}$, $x_B=600\un{m}$.
3. Evento C: $t_C=2\,\mu\text{s}$, $x_C=400\un{m}$.
4. Evento D: $t_D=4\,\mu\text{s}$, $x_D=700\un{m}$.

Entre las alternativas de abajo, marca aquella en la que es físicamente imposible que haya una relación causal entre el par de eventos indicado.

- [x] A y B
- [ ] B y D
- [ ] B y C
- [ ] C y D
- [ ] A y D

# pistas
1. Ninguna señal viaja más rápido que la luz. ¿Qué condición pone eso entre la distancia y el tiempo que separan dos eventos?
2. La luz recorre $300\un{m}$ en $1\,\mu\text{s}$. Compara $|\Delta x|$ con $c\,|\Delta t|$ en cada par.

# errores

1. Puede haber relación causal. En $3\,\mu\text{s}$ la luz recorre $900\un{m}$, y solo los separan $100\un{m}$.
2. Puede haber relación causal. En $1\,\mu\text{s}$ la luz recorre $300\un{m}$, más que los $200\un{m}$ que los separan.
3. Puede haber relación causal. En $2\,\mu\text{s}$ la luz recorre $600\un{m}$, más que los $300\un{m}$ que los separan.
4. Puede haber relación causal. Están lejos, a $700\un{m}$, pero en $4\,\mu\text{s}$ la luz recorre $1200\un{m}$.

# solución
Un evento solo puede causar otro si una señal alcanza a ir de uno al otro sin superar a la luz:

$$|\Delta x|\le c\,|\Delta t|$$

Con $c=3\times10^8\un{m/s}=300\un{m}$ por microsegundo:

| Par | Distancia | Alcance de la luz |
|---|---|---|
| A y B | $600\un{m}$ | $300\un{m}$ |
| A y D | $700\un{m}$ | $1200\un{m}$ |
| B y C | $200\un{m}$ | $300\un{m}$ |
| B y D | $100\un{m}$ | $900\un{m}$ |
| C y D | $300\un{m}$ | $600\un{m}$ |

Solo entre A y B la distancia es mayor que el alcance de la luz. Ese par no puede tener relación causal.

**Comprobación.** Una señal entre esos dos eventos tendría que viajar a $600\un{m}$ por microsegundo, es decir, a $2c$.

**Para recordar.** Cuando $|\Delta x|>c\,|\Delta t|$, el orden temporal de los eventos depende del marco de referencia. Por eso ninguno puede ser causa del otro.
