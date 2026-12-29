---
title: Simultaneidad, posición y causalidad entre dos eventos
topics: [relatividad]
paper: false
---
# pt
Em um certo referencial inercial, dois eventos são separados no tempo por um intervalo $\Delta t$ e no espaço por uma distância $\Delta x$. Sendo $c$ a velocidade da luz no vácuo, considere as seguintes afirmações:

I. Se $\Delta x/\Delta t>c$, então existe um outro referencial inercial em que os dois eventos são simultâneos.
II. Se $\Delta x/\Delta t<c$, então existe um outro referencial inercial em que os dois eventos ocorrem na mesma posição.
III. Se $\Delta x/\Delta t>c$, então é possível que haja uma relação causal entre os eventos.

Apenas as seguintes afirmações estão corretas

- [x] I e II
- [ ] II e III
- [ ] II
- [ ] III
- [ ] I, II e III

# es
En cierto sistema de referencia inercial, dos eventos están separados en el tiempo por un intervalo $\Delta t$ y en el espacio por una distancia $\Delta x$. Si $c$ es la velocidad de la luz en el vacío, considera las siguientes afirmaciones:

I. Si $\Delta x/\Delta t>c$, entonces existe otro sistema de referencia inercial en el que los dos eventos son simultáneos.
II. Si $\Delta x/\Delta t<c$, entonces existe otro sistema de referencia inercial en el que los dos eventos ocurren en la misma posición.
III. Si $\Delta x/\Delta t>c$, entonces es posible que haya una relación causal entre los eventos.

Solo son correctas las siguientes afirmaciones

- [x] I y II
- [ ] II y III
- [ ] II
- [ ] III
- [ ] I, II y III

# pistas
1. Escribe las transformaciones de Lorentz de $\Delta t'$ y $\Delta x'$, e iguala a cero cada una.
2. La velocidad $v$ que obtienes para el otro sistema tiene que ser menor que $c$.
3. Para que un evento cause otro, algo tiene que viajar entre los dos. ¿Con qué rapidez, como máximo?

# errores

1. La III es falsa: para unir los eventos haría falta una señal más rápida que la luz. Además, falta la I.
2. Falta la I. Los eventos son simultáneos para quien se mueve con $v=c^2\Delta t/\Delta x$, que es menor que $c$.
3. La III es la única falsa: para unir los eventos haría falta una señal más rápida que la luz.
4. La III es falsa. Con $\Delta x/\Delta t>c$, ni la luz alcanza a ir de un evento al otro.

# solución
Las transformaciones de Lorentz dan las separaciones en un sistema que se mueve con velocidad $v$ respecto del primero:

$$\Delta t'=\gamma\left(\Delta t-\frac{v\,\Delta x}{c^2}\right)$$

$$\Delta x'=\gamma\left(\Delta x-v\,\Delta t\right)$$

Para cada afirmación buscamos la velocidad $v$ que haría falta. El sistema existe solo si $v<c$.

**I es verdadera.** Dos eventos son simultáneos si $\Delta t'=0$. El paréntesis de la primera ecuación se anula con

$$v=\frac{c^2\,\Delta t}{\Delta x}=\frac{c}{\Delta x/\Delta t}\;c$$

Como $\Delta x/\Delta t>c$, el factor que multiplica a $c$ es menor que 1. Entonces $v<c$ y el sistema existe.

**II es verdadera.** Ocurren en la misma posición si $\Delta x'=0$. El paréntesis de la segunda ecuación se anula con

$$v=\frac{\Delta x}{\Delta t}$$

La afirmación supone $\Delta x/\Delta t<c$, así que el sistema también existe.

**III es falsa.** Para que un evento cause el otro, algo tiene que viajar entre los dos. Esa señal necesitaría la velocidad $\Delta x/\Delta t$, que es mayor que $c$, y nada viaja tan rápido. Además, el orden depende del sistema: con $v$ mayor que la velocidad hallada en I, $\Delta t'$ cambia de signo. Si en unos sistemas va primero un evento y en otros el otro, ninguno puede ser la causa.

Solo I y II son correctas.

**Comprobación.** El intervalo $c^2\Delta t^2-\Delta x^2$ es el mismo en todos los sistemas. Si es negativo, puede haber simultaneidad, pero nunca la misma posición. Si es positivo, pasa lo contrario.

**Para recordar.** Separación de tipo espacio: hay un sistema donde son simultáneos y no hay causalidad. Separación de tipo tiempo: hay un sistema donde ocurren en el mismo lugar y puede haber causalidad.
