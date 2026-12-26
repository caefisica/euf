---
title: Corriente al conectar una esfera a tierra
topics: [circuitos, electrostatica]
paper: true
---
# pt
Uma esfera condutora de raio $a$ está inicialmente carregada com carga elétrica $q$. No instante $t=0$, a esfera é aterrada por um fio de resistência elétrica $R$. Qual o módulo da corrente elétrica no fio como função do tempo?

- [x] $\dfrac{q}{4\pi\epsilon_0Ra}e^{-t/(4\pi\epsilon_0Ra)}$
- [ ] $\dfrac{q}{4\pi\epsilon_0Ra}e^{-t/(4\pi\epsilon_0R^2)}$
- [ ] $\dfrac{q}{4\pi\epsilon_0R^2a^2}e^{-t/(4\pi\epsilon_0Ra)}$
- [ ] $\dfrac{qa}{4\pi\epsilon_0R}e^{-t/(4\pi\epsilon_0R^2)}$
- [ ] $\dfrac{qR}{4\pi\epsilon_0a}e^{-t/(4\pi\epsilon_0a^2)}$

# es
Una esfera conductora de radio $a$ tiene inicialmente una carga eléctrica $q$. En el instante $t=0$, la esfera se conecta a tierra con un hilo de resistencia eléctrica $R$. ¿Cuál es el módulo de la corriente eléctrica en el hilo en función del tiempo?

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

La corriente es el ritmo con que la esfera pierde carga:

$$i(t)=-\frac{\dd Q}{\dd t}=\frac{q}{4\pi\epsilon_0Ra}\,e^{-t/(4\pi\epsilon_0Ra)}$$

**Comprobación.** En $t=0$ la corriente es $V_0/R$, con $V_0=q/(4\pi\epsilon_0a)$, como dice la ley de Ohm. La constante de tiempo es $RC$, con $C=4\pi\epsilon_0a$, la capacitancia de una esfera aislada.

**Error común.** $R$ es la resistencia del hilo, no un radio. Por eso $4\pi\epsilon_0R^2$ no es un tiempo.
