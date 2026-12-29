---
title: Superposición de armónicos esféricos
topics: [momento-angular, formalismo]
paper: false
---
# pt
A parte angular da função de onda de uma determinada partícula movendo-se em um potencial central é dada por

$$\psi(\theta,\varphi)=\frac{1}{\sqrt{25}}\big[4Y_{42}(\theta,\varphi)-2Y_{62}(\theta,\varphi)$$

$$+\,Y_{31}(\theta,\varphi)-2Y_{10}(\theta,\varphi)\big],$$

em que $Y_{lm}(\theta,\varphi)$ são os harmônicos esféricos, $\theta$ e $\varphi$ são os ângulos polar e azimutal, respectivamente, $l$ é o número quântico correspondente ao módulo do momento angular e $m$ o correspondente à projeção do momento angular ao longo do eixo $z$. A probabilidade de encontrarmos essa partícula em um estado com $m=2$ é

- [x] $4/5$
- [ ] $16/25$
- [ ] $12/25$
- [ ] $1/5$
- [ ] $0$

# es
La parte angular de la función de onda de una partícula que se mueve en un potencial central está dada por

$$\psi(\theta,\varphi)=\frac{1}{\sqrt{25}}\big[4Y_{42}(\theta,\varphi)-2Y_{62}(\theta,\varphi)$$

$$+\,Y_{31}(\theta,\varphi)-2Y_{10}(\theta,\varphi)\big],$$

donde $Y_{lm}(\theta,\varphi)$ son los armónicos esféricos, $\theta$ y $\varphi$ son los ángulos polar y azimutal, respectivamente, $l$ es el número cuántico que corresponde al módulo del momento angular y $m$ el que corresponde a la proyección del momento angular a lo largo del eje $z$. La probabilidad de encontrar esa partícula en un estado con $m=2$ es

# pistas
1. La pregunta solo fija $m$. El valor de $l$ puede ser cualquiera.
2. ¿Qué términos de la suma tienen el segundo índice igual a 2?
3. Eleva al cuadrado cada uno de esos coeficientes, con el factor de adelante incluido, y suma.

# errores

1. Cuenta solo $Y_{42}$. La pregunta fija $m$, no $l$, así que $Y_{62}$ también cuenta.
2. Resta los cuadrados por el signo menos de $Y_{62}$: $\frac{16-4}{25}$. El signo desaparece al elevar al cuadrado.
3. Es la probabilidad de que $m$ no sea 2: $\frac{1+4}{25}$.
4. Sería cero si ningún término tuviera $m=2$, y hay dos: $Y_{42}$ y $Y_{62}$.

# solución
Los armónicos esféricos son ortonormales. Por eso la probabilidad de cada par $(l,m)$ es el cuadrado de su coeficiente, con el factor $1/\sqrt{25}$ incluido.

Los términos con $m=2$ son $Y_{42}$ e $Y_{62}$. Tienen distinto $l$, así que son ortogonales y sus probabilidades se suman:

$$P(m=2)=\frac{4^2+(-2)^2}{25}=\frac{20}{25}=\frac45$$

**Comprobación.** Los otros dos dan $P(m=1)=\frac{1}{25}$ y $P(m=0)=\frac{4}{25}$. El total es $\frac{20+1+4}{25}=1$.

**Error común.** Restar los cuadrados por el signo menos de $Y_{62}$: $\frac{16-4}{25}=\frac{12}{25}$. El signo desaparece al elevar al cuadrado. Contar solo $Y_{42}$ da $\frac{16}{25}$, que tampoco es correcto.
