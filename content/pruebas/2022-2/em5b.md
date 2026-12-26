---
title: Esfera cargada que se descarga a tierra
topics: [circuitos, electrostatica]
paper: false
---
# pt
Uma esfera condutora de raio $a$ está inicialmente carregada com carga elétrica $q$. No instante $t=0$, a esfera é aterrada por um fio de resistência elétrica $R$. Qual a carga elétrica na esfera como função do tempo?

- [x] $qe^{-t/(4\pi\epsilon_0Ra)}$
- [ ] $qe^{-t/(4\pi\epsilon_0R^2)}$
- [ ] $qe^{-t/(4\pi\epsilon_0a^2)}$
- [ ] $q\dfrac aRe^{-t/(4\pi\epsilon_0R^2)}$
- [ ] $q\dfrac Rae^{-t/(4\pi\epsilon_0a^2)}$

# es
Una esfera conductora de radio $a$ tiene inicialmente una carga eléctrica $q$. En el instante $t=0$, la esfera se conecta a tierra con un hilo de resistencia eléctrica $R$. ¿Cuál es la carga eléctrica de la esfera en función del tiempo?

# pistas
1. La esfera se comporta como un capacitor que se descarga a través de una resistencia.
2. Si la esfera tiene carga $Q$, su potencial respecto de tierra es $V=\dfrac{Q}{4\pi\epsilon_0a}$.
3. La ley de Ohm da la corriente, $V/R$, y esa corriente es $-\dfrac{\dd Q}{\dd t}$.

# solución
Cuando la esfera tiene carga $Q$, su potencial respecto de tierra es

$$V=\frac{Q}{4\pi\epsilon_0a}$$

La corriente en el hilo es $V/R$, y es la carga que la esfera pierde por segundo:

$$-\frac{\dd Q}{\dd t}=\frac{V}{R}=\frac{Q}{4\pi\epsilon_0Ra}$$

La solución con $Q(0)=q$ es

$$Q(t)=q\,e^{-t/(4\pi\epsilon_0Ra)}$$

**Comprobación.** En $t=0$ queda $q$, y después de mucho tiempo la esfera se descarga por completo. La constante de tiempo es $RC$, con $C=4\pi\epsilon_0a$, la capacitancia de una esfera aislada.

**Error común.** $R$ es la resistencia del hilo, no un radio. Por eso $4\pi\epsilon_0R^2$ no es un tiempo.
