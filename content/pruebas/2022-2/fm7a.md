---
title: Dos eventos separados en el espacio y en el tiempo
topics: [relatividad]
paper: false
---
# pt
Em um certo referencial inercial, dois eventos são separados no tempo por um intervalo $\Delta t$ e no espaço por uma distância $\Delta x$. Sendo $c$ a velocidade da luz no vácuo, considere as seguintes afirmações:

I. Se $\Delta x/\Delta t>c$, então existe um outro referencial inercial em que os dois eventos são simultâneos.
II. Se $\Delta x/\Delta t<c$, então existe um outro referencial inercial em que os dois eventos ocorrem na mesma posição.
III. Se $\Delta x/\Delta t<c$, então é possível que haja uma relação causal entre os eventos.

Apenas as seguintes afirmações estão corretas

- [x] I, II e III
- [ ] II e III
- [ ] II
- [ ] III
- [ ] I e II

# es
En cierto sistema de referencia inercial, dos eventos están separados en el tiempo por un intervalo $\Delta t$ y en el espacio por una distancia $\Delta x$. Si $c$ es la velocidad de la luz en el vacío, considera las siguientes afirmaciones:

I. Si $\Delta x/\Delta t>c$, entonces existe otro sistema de referencia inercial en el que los dos eventos son simultáneos.
II. Si $\Delta x/\Delta t<c$, entonces existe otro sistema de referencia inercial en el que los dos eventos ocurren en la misma posición.
III. Si $\Delta x/\Delta t<c$, entonces es posible que haya una relación causal entre los eventos.

Solo son correctas las siguientes afirmaciones

- [x] I, II y III
- [ ] II y III
- [ ] II
- [ ] III
- [ ] I y II

# pistas
1. Escribe las transformaciones de Lorentz de $\Delta t'$ y $\Delta x'$, e iguala a cero cada una.
2. La velocidad $v$ que obtienes para el otro sistema tiene que ser menor que $c$.
3. Para que un evento cause otro, algo tiene que viajar entre los dos. ¿Con qué rapidez, como máximo?

# errores

1. Falta la I. Los eventos son simultáneos para quien se mueve con $v=c^2\Delta t/\Delta x$, que es menor que $c$.
2. Faltan la I y la III. Con $\Delta x/\Delta t>c$ hay un sistema donde son simultáneos, y con $\Delta x/\Delta t<c$ una señal puede unirlos.
3. Faltan la I y la II. En la II basta un sistema que se mueva con $v=\Delta x/\Delta t$, que es menor que $c$.
4. Falta la III. Si $\Delta x/\Delta t<c$, una señal más lenta que la luz puede ir de un evento al otro.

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

**III es verdadera.** Para que un evento cause el otro, algo tiene que viajar entre los dos. Esa señal necesita la velocidad $\Delta x/\Delta t$, que es menor que $c$, y eso es posible. Además el orden no cambia: si $\Delta t>0$, el producto $v\,\Delta x/c^2$ es menor que $\Delta t$ para todo $v<c$, y $\Delta t'$ también es positivo. El primero va antes en todos los sistemas inerciales.

Las tres afirmaciones son correctas.

**Comprobación.** El intervalo $c^2\Delta t^2-\Delta x^2$ es el mismo en todos los sistemas. Si es negativo, puede haber simultaneidad, pero nunca la misma posición. Si es positivo, pasa lo contrario.

**Para recordar.** Separación de tipo espacio: hay un sistema donde son simultáneos y no hay causalidad. Separación de tipo tiempo: hay un sistema donde ocurren en el mismo lugar y puede haber causalidad.
