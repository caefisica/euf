---
title: Función espacial de dos electrones en un pozo
topics: [atomos]
paper: false
---
# pt
Quando um poço de potencial infinito contém apenas 1 elétron, suas autoenergias são $E_n$, com $n=1,2,3,\dots$ e $E_1< E_2< E_3<\dots$, enquanto suas respectivas autofunções são $\psi_n(x)$. Vamos analisar um sistema de 2 elétrons não interagentes neste mesmo poço. Denotando como $x_1$ e $x_2$ as coordenadas espaciais do sistema de 2 elétrons, considere as afirmações abaixo.

I. A parte espacial da função de onda do sistema no estado fundamental é $\psi_1(x_1)\psi_1(x_2)$.
II. A parte espacial da função de onda do sistema no 1º estado excitado pode ser $\psi_1(x_1)\psi_2(x_2)$.
III. A parte espacial da função de onda do sistema no 1º estado excitado pode ser

$$\frac{1}{\sqrt2}\left[\psi_1(x_1)\psi_2(x_2)+\psi_2(x_1)\psi_1(x_2)\right].$$

Apenas estão corretas as afirmações

- [x] I e III
- [ ] I e II
- [ ] I, II e III
- [ ] II
- [ ] III

# es
Cuando un pozo de potencial infinito contiene un solo electrón, sus autoenergías son $E_n$, con $n=1,2,3,\dots$ y $E_1< E_2< E_3<\dots$, y sus respectivas autofunciones son $\psi_n(x)$. Vamos a analizar un sistema de 2 electrones que no interactúan en este mismo pozo. Llamamos $x_1$ y $x_2$ a las coordenadas espaciales del sistema de 2 electrones. Considera las afirmaciones de abajo.

I. La parte espacial de la función de onda del sistema en el estado fundamental es $\psi_1(x_1)\psi_1(x_2)$.
II. La parte espacial de la función de onda del sistema en el primer estado excitado puede ser $\psi_1(x_1)\psi_2(x_2)$.
III. La parte espacial de la función de onda del sistema en el primer estado excitado puede ser

$$\frac{1}{\sqrt2}\left[\psi_1(x_1)\psi_2(x_2)+\psi_2(x_1)\psi_1(x_2)\right].$$

Solo son correctas las afirmaciones

- [x] I y III
- [ ] I y II
- [ ] I, II y III
- [ ] II
- [ ] III

# pistas
1. Los dos electrones son indistinguibles. ¿Qué debe pasarle a la función de onda total al intercambiarlos?
2. No olvides el espín: la función total es la parte espacial por la parte de espín.
3. La parte espacial debe quedar igual o cambiar de signo al intercambiar $x_1$ y $x_2$. Prueba las tres.

# errores

1. Acepta la II, que no tiene simetría al intercambiar los electrones, y rechaza la III, que sí la tiene y va con el singlete.
2. Acepta la II porque su energía es la correcta. Eso no basta: al intercambiar los electrones, la función tiene que quedar igual o cambiar solo de signo.
3. Elige la única falsa. $\psi_1(x_1)\psi_2(x_2)$ dice qué electrón está en cada estado, y los electrones no se distinguen.
4. Rechaza la I. Los dos electrones caben en $\psi_1$ si sus espines son opuestos.

# solución
Los electrones son fermiones idénticos: la función de onda total, espacio por espín, debe cambiar de signo al intercambiarlos.

**El espín.** Dos espines $\frac12$ forman un singlete, que cambia de signo al intercambiarlos, o un triplete de 3 estados, que no cambia. Para que el producto cambie de signo hay dos casos: parte espacial simétrica con el singlete, o antisimétrica con el triplete.

**La energía.** Los electrones no interactúan, así que la energía es la suma de las de cada uno. La menor es $2E_1$, con los dos en el nivel 1. La siguiente es $E_1+E_2$, con uno en cada nivel.

**I es verdadera.** $\psi_1(x_1)\psi_1(x_2)$ es simétrica y tiene la energía mínima, $2E_1$. Los dos electrones ocupan el nivel 1 con espines opuestos, en el singlete.

**II es falsa.** $\psi_1(x_1)\psi_2(x_2)$ dice que el electrón 1 está en el nivel 1 y el electrón 2 en el nivel 2. Eso los distingue. Al intercambiarlos sale otra función, que no es igual ni opuesta a la primera.

**III es verdadera.** La suma es simétrica, tiene energía $E_1+E_2$ y se combina con el singlete.

**Comprobación.** Al intercambiar $x_1$ y $x_2$ en la III, los dos sumandos cambian de lugar y la suma queda igual. Con un signo menos entre ellos cambiaría de signo, y también sería válida, pero con el triplete.

**Error común.** Aceptar la II porque su energía, $E_1+E_2$, es la correcta. Cumplir la ecuación de Schrödinger no basta: también hace falta la simetría.
