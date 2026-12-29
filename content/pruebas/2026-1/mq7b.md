---
title: Valor esperado de L² en una suma de Y₄₂ y Y₂₂
topics: [momento-angular, formalismo]
paper: false
---
# pt
A parte angular da função de onda de uma certa partícula movendo-se em um potencial central é dada por

$$\psi(\theta,\varphi)=\frac1{\sqrt2}\left[Y_{42}(\theta,\varphi)+Y_{22}(\theta,\varphi)\right],$$

em que $Y_{lm}(\theta,\varphi)$ são os harmônicos esféricos, $\theta$ e $\varphi$ são os ângulos polar e azimutal, respectivamente, $l$ é o número quântico correspondente ao módulo do momento angular e $m$ dá a projeção do momento angular ao longo do eixo $z$. Nesse estado, o valor esperado do quadrado do momento angular, $L^2$, é

- [x] $13\hbar^2$.
- [ ] $3\hbar^2$.
- [ ] $26\hbar^2$.
- [ ] $6\hbar^2$.
- [ ] $10\hbar^2$.

# es
La parte angular de la función de onda de cierta partícula que se mueve en un potencial central es

$$\psi(\theta,\varphi)=\frac1{\sqrt2}\left[Y_{42}(\theta,\varphi)+Y_{22}(\theta,\varphi)\right],$$

donde $Y_{lm}(\theta,\varphi)$ son los armónicos esféricos, $\theta$ y $\varphi$ son los ángulos polar y azimutal, respectivamente, $l$ es el número cuántico que corresponde al módulo del momento angular y $m$ da la proyección del momento angular sobre el eje $z$. En ese estado, el valor esperado del cuadrado del momento angular, $L^2$, es

# pistas
1. Cada armónico esférico es autofunción de $L^2$. ¿Con qué autovalor?
2. ¿Con qué probabilidad se mide cada valor de $l$? Mira el cuadrado de los coeficientes.

# errores
1. Es el promedio de los $l$, $\frac12(4+2)$. Hay que promediar $l(l+1)$.
2. Olvida las probabilidades. Suma $20\hbar^2+6\hbar^2$ sin multiplicar cada uno por $\frac12$.
3. Es el valor de $l=2$ solo. La mitad de las veces se mide $l=4$, que da $20\hbar^2$.
4. Usa $\hbar^2l^2$ en vez de $\hbar^2l(l+1)$: $\frac12(16+4)\hbar^2$.

# solución
Los armónicos esféricos son autofunciones de $L^2$ con autovalor $\hbar^2l(l+1)$:

- $Y_{42}$: $l=4$ y $L^2=20\hbar^2$.
- $Y_{22}$: $l=2$ y $L^2=6\hbar^2$.

Son ortonormales, así que no hay términos cruzados. Cada valor aparece con probabilidad $\left(\frac1{\sqrt2}\right)^2=\frac12$:

$$\langle L^2\rangle=\frac12(20\hbar^2)+\frac12(6\hbar^2)=13\hbar^2$$

**Comprobación.** Las probabilidades suman 1 y el resultado está justo en medio de $6\hbar^2$ y $20\hbar^2$, como debe ser con pesos iguales.

**Error común.** Usar $\hbar^2l^2$ en vez de $\hbar^2l(l+1)$. Así sale $\frac12(16+4)\hbar^2=10\hbar^2$.
