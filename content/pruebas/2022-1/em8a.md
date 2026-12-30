---
title: Luz con polarización lineal en x en un cristal quiral
topics: [ondas, materiales]
paper: true
---
# pt
O campo elétrico de uma onda eletromagnética linearmente polarizada que se propaga no vácuo é dado pela parte real de $\mathbf E=E\,e^{ik(z-ct)}\,\mathbf x$, sendo $\mathbf x$ o vetor unitário na direção do eixo $x$ positivo. O mesmo campo elétrico pode ser escrito como uma combinação linear da forma $\mathbf E=(\mathbf E_++\mathbf E_-)/2$, onde $\mathbf E_\pm=E\,e^{ik(z-ct)}(\mathbf x\mp i\mathbf y)$ descrevem ondas circularmente polarizadas no sentido horário e anti-horário, respectivamente. Suponha que a onda incide normalmente sobre um cristal cujo índice de refração depende do estado de polarização circular. Nesse cristal, os índices de refração são $n\pm\delta n$ para polarização circular descrita por $\mathbf E_+$ e $\mathbf E_-$, respectivamente.

Qual o ângulo de rotação (em módulo) do plano de polarização da onda após ela ter se propagado uma distância $d$ dentro desse meio?

- [x] $kd\,\delta n$
- [ ] $2kd\,\delta n$
- [ ] $2kd\,\delta n/n$
- [ ] $2kdn\,\delta n$
- [ ] $0$

# es
El campo eléctrico de una onda electromagnética con polarización lineal que se propaga en el vacío es la parte real de $\mathbf E=E\,e^{ik(z-ct)}\,\mathbf x$, donde $\mathbf x$ es el vector unitario en la dirección del eje $x$ positivo. El mismo campo eléctrico se puede escribir como una combinación lineal de la forma $\mathbf E=(\mathbf E_++\mathbf E_-)/2$, donde $\mathbf E_\pm=E\,e^{ik(z-ct)}(\mathbf x\mp i\mathbf y)$ describen ondas con polarización circular en sentido horario y antihorario, respectivamente. Supón que la onda incide de manera normal sobre un cristal cuyo índice de refracción depende del estado de polarización circular. En ese cristal, los índices de refracción son $n\pm\delta n$ para la polarización circular descrita por $\mathbf E_+$ y $\mathbf E_-$, respectivamente.

¿Cuál es el ángulo de rotación (en módulo) del plano de polarización de la onda después de propagarse una distancia $d$ dentro de ese medio?

# pistas
1. Sigue por separado cada onda circular. Dentro del cristal, cada una acumula una fase distinta.
2. En un medio de índice $n$, la fase que se acumula en una distancia $d$ es $nkd$. Escríbela para $n+\delta n$ y para $n-\delta n$.
3. Suma las dos ondas al salir. Saca como factor común la fase media y mira en qué dirección apunta lo que queda.

# errores

1. Es la diferencia de fase entre las dos ondas circulares. El plano de polarización gira la mitad.
2. La fase de cada onda es $k(n\pm\delta n)d$, y al restarlas $n$ se cancela. Además, el ángulo es la mitad de esa diferencia.
3. Sale de restar los cuadrados de los índices, $(n+\delta n)^2-(n-\delta n)^2=4n\,\delta n$, y tomar la mitad. La fase va con el índice, sin cuadrado.
4. Sería cero si las dos ondas circulares tuvieran el mismo índice. Aquí una se atrasa respecto de la otra, y el plano gira.

# solución
Cada onda circular avanza por el cristal con su propio índice, así que se siguen por separado y se suman a la salida.

**Fase de cada onda.** En un medio de índice $n'$ la frecuencia no cambia y el número de onda pasa de $k$ a $n'k$. En una distancia $d$, la onda acumula una fase $n'kd$. Los índices son $n+\delta n$ para $\mathbf E_+$ y $n-\delta n$ para $\mathbf E_-$, y las fases son

$$(n\pm\delta n)\,kd=nkd\pm\theta,\quad\theta=kd\,\delta n$$

La fase $nkd$ es común a las dos ondas. Lo que las distingue es un factor $e^{+i\theta}$ para $\mathbf E_+$ y $e^{-i\theta}$ para $\mathbf E_-$.

**Suma a la salida.** Se reemplaza en la combinación del enunciado, $(\mathbf E_++\mathbf E_-)/2$. Fuera del factor común quedan los vectores $\mathbf x\mp i\mathbf y$:

$$\tfrac12\left[e^{i\theta}(\mathbf x-i\mathbf y)+e^{-i\theta}(\mathbf x+i\mathbf y)\right]$$

Se juntan los términos con $\mathbf x$ y los términos con $\mathbf y$:

$$\mathbf x\,\frac{e^{i\theta}+e^{-i\theta}}{2}+\mathbf y\,\frac{e^{i\theta}-e^{-i\theta}}{2i}$$

En el segundo término se usó $-i=1/i$. Por la fórmula de Euler, la primera fracción es $\cos\theta$ y la segunda es $\sen\theta$:

$$\mathbf x\cos\theta+\mathbf y\sen\theta$$

**Qué significa.** Los dos coeficientes son reales, así que las componentes $x$ e $y$ oscilan en fase y la onda sigue con polarización lineal. Su dirección es un vector unitario que forma un ángulo $\theta$ con $\mathbf x$, la dirección inicial. El plano giró

$$\theta=kd\,\delta n$$

**Comprobación.** Con $\delta n=0$ queda $\mathbf x$, la polarización inicial. El índice medio $n$ solo entra en la fase común y no puede afectar la dirección.

**Error común.** $2kd\,\delta n$ es la diferencia de fase entre las dos ondas circulares. El plano de polarización gira la mitad de esa diferencia.
