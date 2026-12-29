---
title: Medidas de energía y momento angular en una superposición
topics: [hidrogeno, formalismo]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em três dimensões sob a ação do potencial $V(r)=C/r$, onde $C$ é uma constante real. Nesse caso, verifica-se que as autoenergias $E_n$ da partícula dependem apenas do número quântico $n=1,2,\ldots$, sendo que as respectivas autofunções (normalizadas) assumem a forma $\psi_{nlm}(r,\theta,\varphi)=R_{nl}(r)Y_{lm}(\theta,\varphi)$. Aqui, $R_{nl}(r)$ é uma função radial e $Y_{lm}(\theta,\varphi)$ é um harmônico esférico. Considere que, no instante inicial $t=0$, o estado da partícula é dado pela função de onda

$$\Phi(\mathbf r,t=0)=\begin{aligned}&\frac{1}{\sqrt2}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\frac12R_{2,1}(r)Y_{1,0}(\theta,\varphi)\\&+\frac12R_{2,2}(r)Y_{2,1}(\theta,\varphi)\end{aligned}$$

Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. A probabilidade $\mathcal P_2$ de encontrarmos o valor $E_2$ em uma medida da energia da partícula no instante inicial é $\mathcal P_2=1/2$.
II. A probabilidade $\mathcal P_{-1}$ de encontrarmos o valor $-\hbar$ em uma medida da componente $L_z$ do momento angular da partícula no instante inicial é $\mathcal P_{-1}=1/2$.
III. Se uma medida do quadrado do momento angular $L^2$ da partícula fosse realizada no instante inicial e obtivesse como resultado o valor $2\hbar^2$, o estado da partícula imediatamente após essa medida seria descrito pela função de onda

$$\Psi(\mathbf r)=\begin{aligned}&\frac{1}{\sqrt2}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\frac{1}{\sqrt2}R_{2,1}(r)Y_{1,0}(\theta,\varphi)\end{aligned}$$

- [x] Apenas as afirmações I e II estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas as afirmações I e III estão corretas.
- [ ] As afirmações I, II e III estão corretas.

# es
Una partícula de masa $m$ se mueve en tres dimensiones bajo la acción del potencial $V(r)=C/r$, donde $C$ es una constante real. En este caso, las autoenergías $E_n$ de la partícula dependen solo del número cuántico $n=1,2,\ldots$, y las autofunciones respectivas (normalizadas) tienen la forma $\psi_{nlm}(r,\theta,\varphi)=R_{nl}(r)Y_{lm}(\theta,\varphi)$. Aquí, $R_{nl}(r)$ es una función radial y $Y_{lm}(\theta,\varphi)$ es un armónico esférico. Considera que, en el instante inicial $t=0$, el estado de la partícula está dado por la función de onda

$$\Phi(\mathbf r,t=0)=\begin{aligned}&\frac{1}{\sqrt2}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\frac12R_{2,1}(r)Y_{1,0}(\theta,\varphi)\\&+\frac12R_{2,2}(r)Y_{2,1}(\theta,\varphi)\end{aligned}$$

Analiza las tres afirmaciones siguientes sobre ese sistema y elige la alternativa correcta.

I. La probabilidad $\mathcal P_2$ de encontrar el valor $E_2$ en una medida de la energía de la partícula en el instante inicial es $\mathcal P_2=1/2$.
II. La probabilidad $\mathcal P_{-1}$ de encontrar el valor $-\hbar$ en una medida de la componente $L_z$ del momento angular de la partícula en el instante inicial es $\mathcal P_{-1}=1/2$.
III. Si en el instante inicial se midiera el cuadrado del momento angular $L^2$ de la partícula y se obtuviera el valor $2\hbar^2$, el estado de la partícula inmediatamente después de esa medida estaría descrito por la función de onda

$$\Psi(\mathbf r)=\begin{aligned}&\frac{1}{\sqrt2}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\frac{1}{\sqrt2}R_{2,1}(r)Y_{1,0}(\theta,\varphi)\end{aligned}$$

- [x] Solo las afirmaciones I y II son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y III son correctas.
- [ ] Las afirmaciones I, II y III son correctas.

# pistas
1. La probabilidad de cada término es el cuadrado de su coeficiente. Anota al lado sus números $n$, $l$ y $m$.
2. La energía depende de $n$, $L_z$ vale $m\hbar$ y $L^2$ vale $l(l+1)\hbar^2$.
3. Después de medir quedan solo los términos compatibles con el resultado. Hay que volver a normalizar.

# errores

1. Falta la II. Solo el primer término tiene $m=-1$, y su probabilidad es $\left(\frac1{\sqrt2}\right)^2=\frac12$.
2. Falta la I. Dos términos tienen $n=2$, y sus probabilidades suman $\frac14+\frac14=\frac12$.
3. La III es falsa: la medida conserva la proporción entre los términos que quedan, y sus probabilidades son $\frac23$ y $\frac13$. Además, falta la II.
4. La III es falsa. Da el mismo peso a los dos términos que quedan, pero el primero sigue siendo el doble de probable.

# solución
Los tres términos son autofunciones distintas. La probabilidad de cada uno es el cuadrado de su coeficiente:

| $(n,l,m)$ | probabilidad |
| --- | --- |
| $(1,1,-1)$ | $\tfrac12$ |
| $(2,1,0)$ | $\tfrac14$ |
| $(2,2,1)$ | $\tfrac14$ |

**I es verdadera.** Tienen $n=2$ el segundo y el tercero: $\mathcal P_2=\tfrac14+\tfrac14=1/2$.

**II es verdadera.** Solo el primer término tiene $m=-1$, y su probabilidad es $1/2$.

**III es falsa.** El valor $2\hbar^2=l(l+1)\hbar^2$ corresponde a $l=1$. Quedan los dos primeros términos, con probabilidad total $\tfrac12+\tfrac14=\tfrac34$. Hay que dividirlos por la raíz de ese número, $\sqrt3/2$, para que la norma vuelva a ser 1:

$$\frac{1/\sqrt2}{\sqrt3/2}=\sqrt{\frac23},\qquad\frac{1/2}{\sqrt3/2}=\sqrt{\frac13}$$

El estado después de la medida es

$$\Psi(\mathbf r)=\begin{aligned}&\sqrt{\frac23}R_{1,1}(r)Y_{1,-1}(\theta,\varphi)\\&+\sqrt{\frac13}R_{2,1}(r)Y_{1,0}(\theta,\varphi)\end{aligned}$$

La función del enunciado da el mismo peso a los dos términos, y no lo tenían.

Solo I y II son correctas.

**Comprobación.** Las tres probabilidades suman 1. Después de la medida, los dos coeficientes al cuadrado también suman 1, y conservan la proporción inicial de $2$ a 1.

**Error común.** Creer que después de la medida todos los términos que quedan pesan igual. La medida descarta términos, pero no cambia la proporción entre los que quedan.

**Un detalle del enunciado.** En el átomo de hidrógeno $l$ debe ser menor que $n$, así que las funciones $R_{1,1}$ y $R_{2,2}$ no existen. Además, solo hay estados ligados si $C<0$. El ejercicio se resuelve de manera formal, tomando los tres términos como autofunciones ortonormales con los números que indican sus índices.
