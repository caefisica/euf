---
title: Energía total de tres osciladores cuánticos
topics: [ensembles, probabilidad]
paper: false
flawed: true
---
# pt
Considere um sistema formado por três osciladores harmônicos quânticos, localizados e não interagentes, cada um vibrando com frequência $\omega$, em contato com um reservatório térmico à temperatura $T$ ($\beta=1/\kB T$). A energia de cada oscilador é dada por

$$E_n=\hbar\omega n,\qquad n=0,1,2,\dots.$$

Se $x=e^{-\beta\hbar\omega}$, assinale a alternativa que corresponde à probabilidade de que a energia total (soma das energias dos três osciladores) seja menor do que $3\hbar\omega$.

Dica: dado que os osciladores são não interagentes, a probabilidade de observar o sistema em uma configuração em que os osciladores harmônicos 1, 2 e 3 são caracterizados pelos números quânticos $n_1$, $n_2$ e $n_3$ é $P_{n_1,n_2,n_3}=e^{-\beta(E_{n_1}+E_{n_2}+E_{n_3})}/\zeta^3$, sendo $\zeta=1+x+x^2+\dots=1/(1-x)$.

- [x] $(1-x)^3(1+3x+3x^2)$.
- [ ] $(1-x)^3(1+x+x^2)$.
- [ ] $(1-x)^3(1+2x+2x^2)$.
- [ ] $3x(1-x)^3$.
- [ ] $3x^2(1-x)^3$.

# es
Considera un sistema formado por tres osciladores armónicos cuánticos, localizados y sin interacción entre ellos. Cada uno vibra con frecuencia $\omega$ y el sistema está en contacto con un reservorio térmico a la temperatura $T$ ($\beta=1/\kB T$). La energía de cada oscilador está dada por

$$E_n=\hbar\omega n,\qquad n=0,1,2,\dots.$$

Si $x=e^{-\beta\hbar\omega}$, marca la alternativa que corresponde a la probabilidad de que la energía total (suma de las energías de los tres osciladores) sea menor que $3\hbar\omega$.

Ayuda: como los osciladores no interactúan, la probabilidad de observar el sistema en una configuración en la que los osciladores armónicos 1, 2 y 3 tienen los números cuánticos $n_1$, $n_2$ y $n_3$ es $P_{n_1,n_2,n_3}=e^{-\beta(E_{n_1}+E_{n_2}+E_{n_3})}/\zeta^3$, con $\zeta=1+x+x^2+\dots=1/(1-x)$.

# pistas
1. La probabilidad de una configuración solo depende de la suma $n_1+n_2+n_3$.
2. Cuenta las configuraciones con total 0, 1 y 2. Los osciladores se distinguen.
3. Si tu cuenta no coincide del todo con ninguna opción, puede que esté bien: la prueba oficial tiene un error aquí. Busca la opción que más se le parece.

# errores

1. Cuenta una sola configuración por cada total. El cuanto de un total 1 puede estar en cualquiera de los tres osciladores.
2. Cuenta dos configuraciones con total 1, y son tres: $(1,0,0)$, $(0,1,0)$ y $(0,0,1)$.
3. Es la probabilidad de que la energía sea exactamente $\hbar\omega$. Faltan los totales 0 y 2.
4. Solo cuenta el total 2, y faltan los totales 0 y 1.

# solución
La energía total es $\hbar\omega(n_1+n_2+n_3)$. Que sea menor que $3\hbar\omega$ significa $n_1+n_2+n_3\le2$. Se suman las probabilidades de todas las configuraciones con total 0, 1 o 2.

**Probabilidad de una configuración.** Se reemplaza $E_n=\hbar\omega n$ en la fórmula de la ayuda y se usa $1/\zeta=1-x$. Si $k=n_1+n_2+n_3$ es el total,

$$P_{n_1,n_2,n_3}=\frac{x^{n_1+n_2+n_3}}{\zeta^3}=(1-x)^3x^k$$

Solo depende del total, así que falta contar cuántas configuraciones hay con cada $k$.

**Número de configuraciones.** Los osciladores están localizados y se distinguen:

- **Total 0:** solo $(0,0,0)$. Hay 1.
- **Total 1:** $(1,0,0)$, $(0,1,0)$ y $(0,0,1)$. Hay 3.
- **Total 2, un oscilador con 2:** $(2,0,0)$, $(0,2,0)$ y $(0,0,2)$. Hay 3.
- **Total 2, dos osciladores con 1:** $(1,1,0)$, $(1,0,1)$ y $(0,1,1)$. Hay 3 más.

Los aportes son $1$, $3x$ y $(3+3)x^2=6x^2$, todos con el factor $(1-x)^3$. La probabilidad correcta es

$$P=(1-x)^3(1+3x+6x^2)$$

**Un detalle del enunciado.** Este resultado no está entre las opciones. La respuesta oficial, $(1-x)^3(1+3x+3x^2)$, solo cuenta 3 de las 6 configuraciones con total 2. La marcamos porque es la que dio la prueba, pero el coeficiente correcto de $x^2$ es 6, como está [demostrado en Lean](https://github.com/caefisica/lean/blob/master/Caefisica/StatisticalPhysics/OscillatorQuanta.lean).

**Comprobación.** La suma sobre todos los totales debe dar 1, así que los números de configuraciones son los coeficientes de

$$\frac{1}{(1-x)^3}=1+3x+6x^2+10x^3+\dots$$

El tercero es 6, no 3.

**Error común.** Contar una sola configuración por cada total, que da $1+x+x^2$. Los osciladores están localizados y se distinguen.
