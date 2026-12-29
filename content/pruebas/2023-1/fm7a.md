---
title: Dos electrones en un pozo infinito
topics: [atomos]
paper: false
---
# pt
Quando um poço de potencial infinito contém apenas 1 elétron, suas autoenergias são $E_n$, com $n=1,2,3,\dots$ e $E_1< E_2< E_3<\dots$, enquanto suas respectivas autofunções são $\psi_n(x)$. Vamos analisar um sistema de 2 elétrons não interagentes nesse mesmo poço. Denotando como $x_1$ e $x_2$ as coordenadas espaciais do sistema de 2 elétrons, considere as afirmações abaixo.

I. A parte espacial da função de onda do sistema no estado fundamental é $\psi_1(x_1)\psi_1(x_2)$.
II. A parte espacial da função de onda do sistema no 1º estado excitado *não* pode ser $\psi_1(x_1)\psi_2(x_2)$.
III. A parte espacial da função de onda do sistema no 1º estado excitado pode ser

$$\frac{1}{\sqrt2}\left[\psi_1(x_1)\psi_2(x_2)+\psi_2(x_1)\psi_1(x_2)\right].$$

Apenas estão corretas as afirmações

- [x] I, II e III
- [ ] I e II
- [ ] I e III
- [ ] II
- [ ] III

# es
Cuando un pozo de potencial infinito contiene un solo electrón, sus autoenergías son $E_n$, con $n=1,2,3,\dots$ y $E_1< E_2< E_3<\dots$, y sus respectivas autofunciones son $\psi_n(x)$. Vamos a analizar un sistema de 2 electrones que no interactúan en ese mismo pozo. Llamamos $x_1$ y $x_2$ a las coordenadas espaciales del sistema de 2 electrones. Considera las afirmaciones de abajo.

I. La parte espacial de la función de onda del sistema en el estado fundamental es $\psi_1(x_1)\psi_1(x_2)$.
II. La parte espacial de la función de onda del sistema en el primer estado excitado *no* puede ser $\psi_1(x_1)\psi_2(x_2)$.
III. La parte espacial de la función de onda del sistema en el primer estado excitado puede ser

$$\frac{1}{\sqrt2}\left[\psi_1(x_1)\psi_2(x_2)+\psi_2(x_1)\psi_1(x_2)\right].$$

Solo son correctas las afirmaciones

- [x] I, II y III
- [ ] I y II
- [ ] I y III
- [ ] II
- [ ] III

# pistas
1. Los electrones son fermiones: la función de onda total, espacio por espín, cambia de signo al intercambiarlos.
2. La parte espacial puede ser simétrica si la de espín es antisimétrica, y al revés.
3. En cada afirmación intercambia $x_1$ y $x_2$. ¿La función queda igual, cambia de signo o se vuelve otra?

# errores

1. Rechaza la III porque los electrones son antisimétricos. Lo antisimétrico es el producto de espacio por espín: esta parte espacial simétrica va con el singlete.
2. Rechaza la II, que es correcta. Al intercambiar los electrones, $\psi_1(x_1)\psi_2(x_2)$ no queda igual ni cambia solo de signo.
3. Rechaza la I y la III, que tienen parte espacial simétrica. Las dos son posibles con el espín en el singlete.
4. Rechaza la I y la II. Los dos electrones caben en $\psi_1$ con espines opuestos, y $\psi_1(x_1)\psi_2(x_2)$ no tiene simetría definida.

# solución
Los electrones son fermiones idénticos: la función de onda total, espacio por espín, debe cambiar de signo al intercambiarlos.

**El espín.** Dos espines $\frac12$ forman un singlete, que cambia de signo al intercambiarlos, o un triplete de 3 estados, que no cambia. Para que el producto cambie de signo hay dos casos: parte espacial simétrica con el singlete, o antisimétrica con el triplete.

**La energía.** Los electrones no interactúan, así que la energía es la suma de las de cada uno. La menor es $2E_1$, con los dos en el nivel 1. La siguiente es $E_1+E_2$, con uno en cada nivel.

**I es verdadera.** $\psi_1(x_1)\psi_1(x_2)$ es simétrica y tiene la energía mínima, $2E_1$. Va con el singlete: los dos electrones comparten el nivel 1 con espines opuestos.

**II es verdadera.** Al intercambiar los electrones, $\psi_1(x_1)\psi_2(x_2)$ se vuelve $\psi_2(x_1)\psi_1(x_2)$, que es otra función. No es simétrica ni antisimétrica, así que no sirve para partículas idénticas.

**III es verdadera.** La suma no cambia al intercambiar $x_1$ y $x_2$. Es simétrica, tiene energía $E_1+E_2$ y va con el singlete.

**Comprobación.** El primer nivel excitado tiene 4 estados: esta función simétrica con el singlete, y la resta, que es antisimétrica, con los 3 estados del triplete. Es lo mismo que elegir un espín para el electrón del nivel 1 y otro para el del nivel 2: $2\cdot2=4$.

**Error común.** Rechazar la III porque los fermiones son antisimétricos. Lo antisimétrico es el producto de espacio por espín, no cada parte.
