---
title: Probabilidades y estado después de medir el momento angular
topics: [hidrogeno, formalismo]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em três dimensões sob a ação do potencial $V(r)=C/r$, onde $C$ é uma constante real. Nesse caso, verifica-se que as autoenergias $E_n$ da partícula dependem apenas do número quântico $n=1,2,\ldots$, sendo que as respectivas autofunções (normalizadas) assumem a forma $\psi_{nlm}(r,\theta,\varphi)=R_{nl}(r)Y_{lm}(\theta,\varphi)$. Aqui, $R_{nl}(r)$ é uma função radial e $Y_{lm}(\theta,\varphi)$ é um harmônico esférico. Considere que, no instante inicial $t=0$, o estado da partícula é dado pela função de onda

$$\Phi(\mathbf r,t=0)=\begin{aligned}&\sqrt{\frac35}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\frac{1}{\sqrt5}R_{2,1}(r)Y_{1,0}(\theta,\varphi)\\&+\frac{1}{\sqrt5}R_{2,2}(r)Y_{2,1}(\theta,\varphi)\end{aligned}$$

Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. A probabilidade $\mathcal P_2$ de encontrarmos o valor $E_2$ em uma medida da energia da partícula no instante inicial é $\mathcal P_2=2/5$.
II. A probabilidade $\mathcal P_{1}$ de encontrarmos o valor $\hbar$ em uma medida da componente $L_z$ do momento angular da partícula no instante inicial é $\mathcal P_{1}=3/5$.
III. Se uma medida do quadrado do momento angular $L^2$ da partícula fosse realizada no instante inicial e obtivesse como resultado o valor $2\hbar^2$, o estado da partícula imediatamente após essa medida seria descrito pela função de onda

$$\Psi(\mathbf r)=\begin{aligned}&\frac{\sqrt3}{2}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\frac12R_{2,1}(r)Y_{1,0}(\theta,\varphi)\end{aligned}$$

- [x] Apenas as afirmações I e III estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas as afirmações I e II estão corretas.
- [ ] Apenas as afirmações II e III estão corretas.

# es
Una partícula de masa $m$ se mueve en tres dimensiones bajo la acción del potencial $V(r)=C/r$, donde $C$ es una constante real. En este caso, las autoenergías $E_n$ de la partícula dependen solo del número cuántico $n=1,2,\ldots$, y las autofunciones respectivas (normalizadas) tienen la forma $\psi_{nlm}(r,\theta,\varphi)=R_{nl}(r)Y_{lm}(\theta,\varphi)$. Aquí, $R_{nl}(r)$ es una función radial y $Y_{lm}(\theta,\varphi)$ es un armónico esférico. Considera que, en el instante inicial $t=0$, el estado de la partícula está dado por la función de onda

$$\Phi(\mathbf r,t=0)=\begin{aligned}&\sqrt{\frac35}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\frac{1}{\sqrt5}R_{2,1}(r)Y_{1,0}(\theta,\varphi)\\&+\frac{1}{\sqrt5}R_{2,2}(r)Y_{2,1}(\theta,\varphi)\end{aligned}$$

Analiza las tres afirmaciones siguientes sobre ese sistema y elige la alternativa correcta.

I. La probabilidad $\mathcal P_2$ de encontrar el valor $E_2$ en una medida de la energía de la partícula en el instante inicial es $\mathcal P_2=2/5$.
II. La probabilidad $\mathcal P_{1}$ de encontrar el valor $\hbar$ en una medida de la componente $L_z$ del momento angular de la partícula en el instante inicial es $\mathcal P_{1}=3/5$.
III. Si en el instante inicial se midiera el cuadrado del momento angular $L^2$ de la partícula y se obtuviera el valor $2\hbar^2$, el estado de la partícula inmediatamente después de esa medida estaría descrito por la función de onda

$$\Psi(\mathbf r)=\begin{aligned}&\frac{\sqrt3}{2}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\frac12R_{2,1}(r)Y_{1,0}(\theta,\varphi)\end{aligned}$$

- [x] Solo las afirmaciones I y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Solo las afirmaciones II y III son correctas.

# pistas
1. La probabilidad de cada término es el cuadrado de su coeficiente. Anota al lado sus números $n$, $l$ y $m$.
2. La energía depende de $n$, $L_z$ vale $m\hbar$ y $L^2$ vale $l(l+1)\hbar^2$.
3. Después de medir quedan solo los términos compatibles con el resultado. Hay que volver a normalizar.

# errores

1. Falta la III. Los dos términos con $l=1$ conservan su proporción, $3$ a $1$, y al normalizar quedan $\frac{\sqrt3}2$ y $\frac12$.
2. La II es falsa: $\frac35$ es la probabilidad de $-\hbar$, y la de $+\hbar$ es $\frac15$. Además, faltan la I y la III.
3. La II es falsa: confunde $m=-1$ con $m=+1$. La probabilidad de $+\hbar$ es $\frac15$. Además, falta la III.
4. La II es falsa: $\frac35$ es la probabilidad de $-\hbar$, no de $+\hbar$. Además, falta la I.

# solución
Los tres términos son autofunciones distintas. La probabilidad de cada uno es el cuadrado de su coeficiente:

| $(n,l,m)$ | probabilidad |
| --- | --- |
| $(1,1,-1)$ | $\tfrac35$ |
| $(2,1,0)$ | $\tfrac15$ |
| $(2,2,1)$ | $\tfrac15$ |

**I es verdadera.** Tienen $n=2$ el segundo y el tercero: $\mathcal P_2=\tfrac15+\tfrac15=2/5$.

**II es falsa.** El valor $+\hbar$ pide $m=1$. Solo lo tiene el tercer término, y su probabilidad es $1/5$. El valor $3/5$ es la probabilidad de $-\hbar$.

**III es verdadera.** El valor $2\hbar^2=l(l+1)\hbar^2$ corresponde a $l=1$. Quedan los dos primeros términos, con probabilidad total $\tfrac35+\tfrac15=\tfrac45$. Hay que dividirlos por la raíz de ese número, $2/\sqrt5$, para que la norma vuelva a ser 1:

$$\frac{\sqrt3/\sqrt5}{2/\sqrt5}=\frac{\sqrt3}{2},\qquad\frac{1/\sqrt5}{2/\sqrt5}=\frac12$$

El estado después de la medida es

$$\Psi(\mathbf r)=\begin{aligned}&\frac{\sqrt3}{2}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\frac12R_{2,1}(r)Y_{1,0}(\theta,\varphi)\end{aligned}$$

Es la función del enunciado.

Solo I y III son correctas.

**Comprobación.** Las tres probabilidades suman 1. Después de la medida, los dos coeficientes al cuadrado también suman 1, y conservan la proporción inicial de $3$ a 1.

**Error común.** Confundir $+\hbar$ con $-\hbar$ al leer el índice $m$ y dar II por buena.

**Un detalle del enunciado.** En la prueba impresa la respuesta correcta aparece dos veces, con el mismo texto. Aquí cambiamos la repetida por «Solo las afirmaciones I y II son correctas». En el átomo de hidrógeno $l$ debe ser menor que $n$, así que las funciones $R_{1,1}$ y $R_{2,2}$ no existen. Además, solo hay estados ligados si $C<0$. El ejercicio se resuelve de manera formal, tomando los tres términos como autofunciones ortonormales con los números que indican sus índices.
