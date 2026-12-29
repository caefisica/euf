---
title: Armónicos esféricos y probabilidad de m = 2
topics: [momento-angular, formalismo]
paper: false
---
# pt
A parte angular da função de onda de uma determinada partícula movendo-se em um potencial central é dada por

$$\psi(\theta,\varphi)=\frac{1}{\sqrt{15}}\big[3Y_{42}(\theta,\varphi)-Y_{62}(\theta,\varphi)$$

$$+\,Y_{31}(\theta,\varphi)-2Y_{10}(\theta,\varphi)\big],$$

em que $Y_{lm}(\theta,\varphi)$ são os harmônicos esféricos, $\theta$ e $\varphi$ são os ângulos polar e azimutal, respectivamente, $l$ é o número quântico correspondente ao módulo do momento angular e $m$ o correspondente à projeção do momento angular ao longo do eixo $z$. A probabilidade de encontrarmos essa partícula em um estado com $m=2$ é

- [x] $2/3$
- [ ] $3/5$
- [ ] $7/15$
- [ ] $1/3$
- [ ] $0$

# es
La parte angular de la función de onda de una partícula que se mueve en un potencial central está dada por

$$\psi(\theta,\varphi)=\frac{1}{\sqrt{15}}\big[3Y_{42}(\theta,\varphi)-Y_{62}(\theta,\varphi)$$

$$+\,Y_{31}(\theta,\varphi)-2Y_{10}(\theta,\varphi)\big],$$

donde $Y_{lm}(\theta,\varphi)$ son los armónicos esféricos, $\theta$ y $\varphi$ son los ángulos polar y azimutal, respectivamente, $l$ es el número cuántico que corresponde al módulo del momento angular y $m$ el que corresponde a la proyección del momento angular a lo largo del eje $z$. La probabilidad de encontrar esa partícula en un estado con $m=2$ es

# pistas
1. En $Y_{lm}$ el segundo índice es $m$. Busca todos los términos con $m=2$.
2. Los armónicos esféricos son ortonormales: la probabilidad de cada uno es el cuadrado de su coeficiente.
3. Suma las probabilidades, no los coeficientes.

# errores

1. Cuenta solo $Y_{42}$. La pregunta fija $m$, no $l$, así que $Y_{62}$ también cuenta.
2. Es menor que lo que aporta $Y_{42}$ solo, $\frac9{15}$. Al sumar $Y_{62}$ la probabilidad crece, porque su signo menos desaparece al elevar al cuadrado.
3. Es la probabilidad de que $m$ no sea 2: $\frac{1+4}{15}$.
4. Sería cero si ningún término tuviera $m=2$, y hay dos: $Y_{42}$ y $Y_{62}$.

# solución
Los armónicos esféricos son ortonormales. Por eso la probabilidad de cada par $(l,m)$ es el cuadrado de su coeficiente, con el factor $1/\sqrt{15}$ incluido.

Los términos con $m=2$ son $Y_{42}$ e $Y_{62}$. Tienen distinto $l$, así que son ortogonales y sus probabilidades se suman:

$$P(m=2)=\frac{3^2+(-1)^2}{15}=\frac{10}{15}=\frac23$$

**Comprobación.** Los otros dos dan $P(m=1)=\frac{1}{15}$ y $P(m=0)=\frac{4}{15}$. El total es $\frac{10+1+4}{15}=1$.

**Error común.** Contar solo $Y_{42}$, que da $\frac{9}{15}=\frac35$. La pregunta fija $m$, no $l$, y por eso $Y_{62}$ también cuenta.
