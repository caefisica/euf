---
title: Luz con polarización lineal en y en un cristal quiral
topics: [ondas, materiales]
paper: true
---
# pt
O campo elétrico de uma onda eletromagnética linearmente polarizada que se propaga no vácuo é dado pela parte real de $\mathbf E=E\,e^{i\omega(z/c-t)}\,\mathbf y$, sendo $\mathbf y$ o vetor unitário na direção do eixo $y$ positivo. O mesmo campo elétrico pode ser escrito como uma combinação linear da forma $\mathbf E=i(\mathbf E_+-\mathbf E_-)/2$, onde $\mathbf E_\pm=E\,e^{i\omega(z/c-t)}(\mathbf x\mp i\mathbf y)$ descrevem ondas circularmente polarizadas no sentido horário e anti-horário, respectivamente. Suponha que a onda incide normalmente sobre um cristal cujo índice de refração depende do estado de polarização circular. Neste cristal, os índices de refração são $n\pm\delta n$ para polarização circular descrita por $\mathbf E_+$ e $\mathbf E_-$, respectivamente.

Qual o ângulo de rotação (em módulo) do plano de polarização da onda após ela ter se propagado uma distância $d$ dentro desse meio?

- [x] $\omega d\,\delta n/c$
- [ ] $2\omega d\,\delta n/c$
- [ ] $2\omega d\,\delta n/(nc)$
- [ ] $2\omega nd\,\delta n/c$
- [ ] $0$

# es
El campo eléctrico de una onda electromagnética con polarización lineal que se propaga en el vacío es la parte real de $\mathbf E=E\,e^{i\omega(z/c-t)}\,\mathbf y$, donde $\mathbf y$ es el vector unitario en la dirección del eje $y$ positivo. El mismo campo eléctrico se puede escribir como una combinación lineal de la forma $\mathbf E=i(\mathbf E_+-\mathbf E_-)/2$, donde $\mathbf E_\pm=E\,e^{i\omega(z/c-t)}(\mathbf x\mp i\mathbf y)$ describen ondas con polarización circular en sentido horario y antihorario, respectivamente. Supón que la onda incide de manera normal sobre un cristal cuyo índice de refracción depende del estado de polarización circular. En ese cristal, los índices de refracción son $n\pm\delta n$ para la polarización circular descrita por $\mathbf E_+$ y $\mathbf E_-$, respectivamente.

¿Cuál es el ángulo de rotación (en módulo) del plano de polarización de la onda después de propagarse una distancia $d$ dentro de ese medio?

# pistas
1. Sigue por separado cada onda circular. Dentro del cristal, cada una acumula una fase distinta.
2. En un medio de índice $n$, la fase que se acumula en una distancia $d$ es $n\dfrac{\omega}{c}d$. Escríbela para $n+\delta n$ y para $n-\delta n$.
3. Suma las dos ondas al salir. Saca como factor común la fase media y mira en qué dirección apunta lo que queda.

# errores

1. Es la diferencia de fase entre las dos ondas circulares. El plano de polarización gira la mitad.
2. La fase de cada onda es $\omega(n\pm\delta n)d/c$, y al restarlas $n$ se cancela. Además, el ángulo es la mitad de esa diferencia.
3. Sale de restar los cuadrados de los índices, $(n+\delta n)^2-(n-\delta n)^2=4n\,\delta n$, y tomar la mitad. La fase va con el índice, sin cuadrado.
4. Sería cero si las dos ondas circulares tuvieran el mismo índice. Aquí una se atrasa respecto de la otra, y el plano gira.

# solución
Cada onda circular avanza por el cristal con su propio índice, así que se siguen por separado y se suman a la salida.

**Fase de cada onda.** En un medio de índice $n'$ la frecuencia no cambia y el número de onda pasa de $\omega/c$ a $n'\omega/c$. En una distancia $d$, la onda acumula una fase $n'\frac{\omega d}{c}$. Los índices son $n+\delta n$ para $\mathbf E_+$ y $n-\delta n$ para $\mathbf E_-$, y las fases son

$$(n\pm\delta n)\,\frac{\omega d}{c}=n\frac{\omega d}{c}\pm\theta,\quad\theta=\frac{\omega d\,\delta n}{c}$$

La fase $n\frac{\omega d}{c}$ es común a las dos ondas. Lo que las distingue es un factor $e^{+i\theta}$ para $\mathbf E_+$ y $e^{-i\theta}$ para $\mathbf E_-$.

**Suma a la salida.** Se reemplaza en la combinación del enunciado, $i(\mathbf E_+-\mathbf E_-)/2$. Fuera del factor común quedan los vectores $\mathbf x\mp i\mathbf y$:

$$\tfrac i2\left[e^{i\theta}(\mathbf x-i\mathbf y)-e^{-i\theta}(\mathbf x+i\mathbf y)\right]$$

Se juntan los términos con $\mathbf x$ y los términos con $\mathbf y$:

$$-\mathbf x\,\frac{e^{i\theta}-e^{-i\theta}}{2i}+\mathbf y\,\frac{e^{i\theta}+e^{-i\theta}}{2}$$

En el primer término se usó $i=-1/i$ y en el segundo $i\cdot(-i)=1$. Por la fórmula de Euler, la primera fracción es $\sen\theta$ y la segunda es $\cos\theta$:

$$-\mathbf x\sen\theta+\mathbf y\cos\theta$$

**Qué significa.** Los dos coeficientes son reales, así que las componentes $x$ e $y$ oscilan en fase y la onda sigue con polarización lineal. Su dirección es un vector unitario que forma un ángulo $\theta$ con $\mathbf y$, la dirección inicial. El plano giró

$$\theta=\frac{\omega d\,\delta n}{c}$$

**Comprobación.** Con $\delta n=0$ queda $\mathbf y$, la polarización inicial. El índice medio $n$ solo entra en la fase común y no puede afectar la dirección.

**Error común.** $2\omega d\,\delta n/c$ es la diferencia de fase entre las dos ondas circulares. El plano de polarización gira la mitad de esa diferencia.
