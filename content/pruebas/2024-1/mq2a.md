---
title: Partículas idénticas, Pauli y Bose-Einstein
topics: [identicas]
paper: false
---
# pt
Sendo V para afirmativa verdadeira e F para afirmativa falsa, indique a sequência correspondente às afirmativas abaixo acerca de partículas quânticas idênticas:

- Em um sistema de partículas quânticas idênticas, a indistinguibilidade das partículas leva à simetrização ou antissimetrização da função de onda do sistema com relação à permutação das coordenadas (incluindo possíveis índices de spin) das partículas.
- Partículas quânticas idênticas são distinguíveis sendo possível identificar as coordenadas (incluindo possíveis índices de spin) de cada partícula na função de onda do sistema de partículas quânticas idênticas.
- O princípio de exclusão de Pauli decorre da antissimetria da função de onda de um sistema de férmions idênticos com relação à permutação das coordenadas (incluindo possíveis índices de spin) dos férmions na dita função de onda.
- A condensação de Bose-Einstein decorre da antissimetria da função de onda de um sistema de férmions idênticos com relação à permutação das coordenadas (incluindo possíveis índices de spin) dos férmions na dita função de onda.

A sequência é:

- [x] V, F, V, F
- [ ] V, F, V, V
- [ ] F, F, V, F
- [ ] V, F, F, F
- [ ] V, F, F, V

# es
Si V es una afirmación verdadera y F una afirmación falsa, indica la secuencia que corresponde a las siguientes afirmaciones sobre partículas cuánticas idénticas:

- En un sistema de partículas cuánticas idénticas, la indistinguibilidad de las partículas lleva a simetrizar o antisimetrizar la función de onda del sistema respecto de la permutación de las coordenadas (incluidos los posibles índices de espín) de las partículas.
- Las partículas cuánticas idénticas son distinguibles, y es posible identificar las coordenadas (incluidos los posibles índices de espín) de cada partícula en la función de onda del sistema de partículas cuánticas idénticas.
- El principio de exclusión de Pauli resulta de la antisimetría de la función de onda de un sistema de fermiones idénticos respecto de la permutación de las coordenadas (incluidos los posibles índices de espín) de los fermiones en esa función de onda.
- La condensación de Bose-Einstein resulta de la antisimetría de la función de onda de un sistema de fermiones idénticos respecto de la permutación de las coordenadas (incluidos los posibles índices de espín) de los fermiones en esa función de onda.

La secuencia es:

# pistas
1. ¿Se puede decir qué partícula es cuál cuando son idénticas?
2. Los fermiones tienen función de onda antisimétrica, y los bosones, simétrica.
3. ¿Qué pasa con una función antisimétrica si dos partículas ocupan el mismo estado?

# errores

1. Da por verdadera la cuarta. La condensación de Bose-Einstein es de bosones, con función de onda simétrica, no de fermiones.
2. Da por falsa la primera. Como las partículas no se pueden distinguir, la función de onda tiene que ser simétrica o antisimétrica.
3. Da por falsa la tercera. Si dos fermiones ocupan el mismo estado, la función antisimétrica se anula: eso es el principio de Pauli.
4. Intercambia las dos últimas. La antisimetría lleva al principio de Pauli, no a la condensación de Bose-Einstein.

# solución
Al permutar dos partículas idénticas nada medible puede cambiar. La función de onda queda igual (bosones) o cambia de signo (fermiones).

- **Primera, verdadera.** Es justo lo que dice esa regla.
- **Segunda, falsa.** Las partículas idénticas son indistinguibles: no se puede asignar una coordenada a una partícula en particular.
- **Tercera, verdadera.** Si dos fermiones ocupan el mismo estado, la función antisimétrica se anula.
- **Cuarta, falsa.** El condensado reúne muchas partículas en un mismo estado. Eso lo hacen los bosones, con función de onda simétrica.

**Comprobación.** Con dos fermiones en los estados $\alpha$ y $\beta$,

$$\psi=\frac{1}{\sqrt2}\left[\alpha(1)\beta(2)-\beta(1)\alpha(2)\right]$$

Si $\alpha=\beta$, $\psi=0$. Con el signo más, el de los bosones, no se anula.
