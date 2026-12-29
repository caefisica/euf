---
title: Partículas idénticas, Pauli y Bose-Einstein
topics: [identicas]
paper: false
---
# pt
Sendo V para afirmativa verdadeira e F para afirmativa falsa, indique a sequência correspondente às afirmativas abaixo acerca de partículas quânticas idênticas:

- Uma vez que partículas quânticas idênticas são distinguíveis não é necessário simetrizar ou antissimetrizar a função de onda de um sistema de partículas quânticas idênticas com relação à permutação das coordenadas (incluindo possíveis índices de spin) das partículas.
- Partículas quânticas idênticas são indistinguíveis não sendo possível identificar as coordenadas (incluindo possíveis índices de spin) de cada partícula na função de onda de um sistema de partículas quânticas idênticas.
- O princípio de exclusão de Pauli decorre da simetria da função de onda de um sistema de bósons idênticos com relação à permutação das coordenadas (incluindo possíveis índices de spin) dos bósons na dita função de onda.
- A condensação de Bose-Einstein decorre da simetria da função de onda de um sistema de bósons idênticos com relação à permutação das coordenadas (incluindo possíveis índices de spin) dos bósons na dita função de onda.

A sequência é:

- [x] F, V, F, V
- [ ] F, V, F, F
- [ ] F, F, F, V
- [ ] V, V, F, F
- [ ] F, V, V, F

# es
Si V es una afirmación verdadera y F una afirmación falsa, indica la secuencia que corresponde a las siguientes afirmaciones sobre partículas cuánticas idénticas:

- Como las partículas cuánticas idénticas son distinguibles, no es necesario simetrizar ni antisimetrizar la función de onda de un sistema de partículas cuánticas idénticas respecto de la permutación de las coordenadas (incluidos los posibles índices de espín) de las partículas.
- Las partículas cuánticas idénticas son indistinguibles, y no es posible identificar las coordenadas (incluidos los posibles índices de espín) de cada partícula en la función de onda de un sistema de partículas cuánticas idénticas.
- El principio de exclusión de Pauli resulta de la simetría de la función de onda de un sistema de bosones idénticos respecto de la permutación de las coordenadas (incluidos los posibles índices de espín) de los bosones en esa función de onda.
- La condensación de Bose-Einstein resulta de la simetría de la función de onda de un sistema de bosones idénticos respecto de la permutación de las coordenadas (incluidos los posibles índices de espín) de los bosones en esa función de onda.

La secuencia es:

# pistas
1. ¿Se puede decir qué partícula es cuál cuando son idénticas?
2. Los fermiones tienen función de onda antisimétrica, y los bosones, simétrica.
3. ¿Qué pasa con una función antisimétrica si dos partículas ocupan el mismo estado?

# errores

1. Da por falsa la cuarta. La simetría de la función de onda permite que muchos bosones ocupen el mismo estado, y de ahí sale la condensación.
2. Da por falsa la segunda. Las partículas idénticas son indistinguibles: no se puede decir qué coordenadas son de cada una.
3. Da por verdadera la primera, que dice que son distinguibles y contradice a la segunda. También da por falsa la cuarta.
4. Intercambia las dos últimas. El principio de Pauli es de fermiones, con función de onda antisimétrica. La simetría de los bosones lleva a la condensación.

# solución
Al permutar dos partículas idénticas nada medible puede cambiar. La función de onda queda igual (bosones) o cambia de signo (fermiones).

- **Primera, falsa.** Las partículas idénticas son indistinguibles, y por eso hay que simetrizar o antisimetrizar.
- **Segunda, verdadera.** No se puede asignar una coordenada a una partícula en particular.
- **Tercera, falsa.** La exclusión de Pauli viene de la antisimetría, y vale para fermiones.
- **Cuarta, verdadera.** La función simétrica permite que muchos bosones ocupen un mismo estado, y eso es el condensado.

**Comprobación.** Con dos fermiones en los estados $\alpha$ y $\beta$,

$$\psi=\frac{1}{\sqrt2}\left[\alpha(1)\beta(2)-\beta(1)\alpha(2)\right]$$

Si $\alpha=\beta$, $\psi=0$. Con el signo más, el de los bosones, no se anula.
