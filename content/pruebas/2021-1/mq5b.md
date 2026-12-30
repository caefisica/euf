---
title: "Átomo de hidrógeno en una superposición: valor medio de L²"
topics: [hidrogeno, momento-angular]
paper: true
---
# pt
Considere um átomo de hidrogênio, sem levar em conta o spin do elétron, em um estado descrito pela função de onda

$$\Psi(\mathbf r)=\frac{1}{\sqrt{11}}\left(\psi_{100}-3\psi_{211}+\psi_{322}\right),$$

onde as funções $\psi_{nlm}(\mathbf r)$ são autofunções normalizadas do operador Hamiltoniano. Dentre as alternativas abaixo, escolha aquela que representa o valor esperado de $L^2$, onde $\vec L$ é o momentum angular orbital.

- [x] $\dfrac{24}{11}\hbar^2$
- [ ] $0$
- [ ] $-\dfrac{12}{11}\hbar^2$
- [ ] $\dfrac{5}{\sqrt{11}}\hbar^2$
- [ ] $-\dfrac{1}{11}\hbar$

# es
Considera un átomo de hidrógeno, sin tener en cuenta el espín del electrón, en un estado descrito por la función de onda

$$\Psi(\mathbf r)=\frac{1}{\sqrt{11}}\left(\psi_{100}-3\psi_{211}+\psi_{322}\right),$$

donde las funciones $\psi_{nlm}(\mathbf r)$ son autofunciones normalizadas del operador hamiltoniano. Entre las alternativas, elige la que representa el valor esperado de $L^2$, donde $\vec L$ es el momento angular orbital.

# pistas
1. La probabilidad de cada componente es el módulo al cuadrado de su coeficiente. ¿Qué pasa con el signo menos?
2. El segundo índice es $l$, y $L^2\psi_{nlm}=\hbar^2l(l+1)\psi_{nlm}$.
3. El valor esperado es la suma de cada valor por su probabilidad.

# errores

1. Solo $\psi_{100}$ tiene $L^2=0$. Los otros dos estados tienen $l=1$ y $l=2$, y juntos suman $\frac{10}{11}$ de la probabilidad.
2. Usa el coeficiente con su signo, como si la probabilidad de $\psi_{211}$ fuera $-\frac9{11}$. Una probabilidad nunca es negativa, y $L^2$ tampoco.
3. Usa los coeficientes sin elevarlos al cuadrado, y $l$ en lugar de $l(l+1)$: $\frac{3\cdot1+1\cdot2}{\sqrt{11}}$.
4. $\langle L^2\rangle$ no puede ser negativo. Además, sus unidades son las de $\hbar^2$, no las de $\hbar$.

# solución
**Las probabilidades.** Las autofunciones $\psi_{nlm}$ son ortonormales. La probabilidad de cada una es el módulo al cuadrado de su coeficiente:

$$P_{100}=\frac1{11},\qquad P_{211}=\frac{(-3)^2}{11}=\frac9{11},\qquad P_{322}=\frac1{11}$$

Suman 1, así que el estado está normalizado.

**Los valores de $L^2$.** El segundo índice de $\psi_{nlm}$ es $l$, y cada autofunción cumple $L^2\psi_{nlm}=\hbar^2l(l+1)\psi_{nlm}$:

$$l=0:\ 0,\qquad l=1:\ 2\hbar^2,\qquad l=2:\ 6\hbar^2$$

**El promedio.** Se suma cada valor por su probabilidad:

$$\langle L^2\rangle=\frac1{11}\left(1\cdot0+9\cdot2\hbar^2+1\cdot6\hbar^2\right)$$

$$\langle L^2\rangle=\frac{18+6}{11}\hbar^2=\frac{24}{11}\hbar^2$$

**Comprobación.** $\frac{24}{11}\approx2{,}2$ está cerca de $2$, el valor de $l=1$, que tiene la mayor probabilidad. Además, un valor medio de $L^2$ no puede ser negativo.

**Error común.** Usar el coeficiente con su signo, como si la probabilidad de $\psi_{211}$ fuera $-\frac9{11}$. Daría $-\frac{12}{11}\hbar^2$, que está entre las opciones. Una probabilidad nunca es negativa.
