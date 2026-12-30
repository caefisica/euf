---
title: Radiación de cuerpo negro en d dimensiones
topics: [cuantos]
paper: true
---
# pt
Considere as seguintes afirmações sobre a radiação de um corpo negro ideal em $d$ dimensões:

I\. A densidade de modos de frequência angular $\omega$ por unidade de volume é $g(\omega)=A_d\,\omega^{d-1}$, onde $A_d$ é uma constante que depende da dimensão $d$.

II\. A energia média de um modo de frequência angular $\omega$ é $\langle\varepsilon(\omega)\rangle=\dfrac{\hbar\omega}{e^{\hbar\omega/k_BT}+1}$, que não depende de $d$.

III\. O potencial químico associado é $\mu=0$ porque o número total de fótons não é conservado. Eles são absorvidos e reemitidos continuamente.

IV\. A densidade de energia total (lei de Stefan-Boltzmann) é $\displaystyle\int_0^\infty g(\omega)\langle\varepsilon(\omega)\rangle\,\dd\omega\propto T^{2d-2}$, onde $T$ é a temperatura.

Qual das alternativas abaixo é a correta?

- [x] Apenas as afirmações I e III são verdadeiras.
- [ ] Nenhuma das afirmações é verdadeira.
- [ ] Apenas a afirmação II é falsa.
- [ ] Apenas a afirmação IV é falsa.
- [ ] Todas as afirmações são verdadeiras.

# es
Considera las siguientes afirmaciones sobre la radiación de un cuerpo negro ideal en $d$ dimensiones:

I\. La densidad de modos de frecuencia angular $\omega$ por unidad de volumen es $g(\omega)=A_d\,\omega^{d-1}$, donde $A_d$ es una constante que depende de la dimensión $d$.

II\. La energía media de un modo de frecuencia angular $\omega$ es $\langle\varepsilon(\omega)\rangle=\dfrac{\hbar\omega}{e^{\hbar\omega/k_BT}+1}$, que no depende de $d$.

III\. El potencial químico asociado es $\mu=0$ porque el número total de fotones no se conserva. Se absorben y se reemiten continuamente.

IV\. La densidad de energía total (ley de Stefan-Boltzmann) es $\displaystyle\int_0^\infty g(\omega)\langle\varepsilon(\omega)\rangle\,\dd\omega\propto T^{2d-2}$, donde $T$ es la temperatura.

¿Cuál de las siguientes alternativas es la correcta?

- [x] Solo las afirmaciones I y III son verdaderas.
- [ ] Ninguna de las afirmaciones es verdadera.
- [ ] Solo la afirmación II es falsa.
- [ ] Solo la afirmación IV es falsa.
- [ ] Todas las afirmaciones son verdaderas.

# pistas
1. Los modos con $k$ entre $k$ y $k+\dd k$ llenan una capa esférica en $d$ dimensiones. ¿Cómo crece su volumen con $k$?
2. Los fotones son bosones. ¿Qué signo lleva el denominador?
3. En la integral de IV, cambia a la variable $x=\hbar\omega/(k_BT)$ y cuenta las potencias de $T$.

# errores
1. I y III son correctas: el conteo de modos da $\omega^{d-1}$, y los fotones se crean y se destruyen sin restricción.
2. Acepta IV, quizá porque en $d=3$ los dos exponentes valen 4. En otra dimensión, $2d-2$ y el exponente correcto, $d+1$, son distintos.
3. Acepta II, pero ese $+1$ es el de los fermiones. Los fotones son bosones y llevan $-1$.
4. II usa la distribución de los fermiones y IV tiene un exponente que solo acierta en $d=3$.

# solución
Revisamos cada afirmación con la distribución de Planck y el conteo de modos en $d$ dimensiones.

**Densidad de modos (I).** En una caja de lado $L$, los vectores de onda permitidos están espaciados de forma uniforme. El número de modos entre $k$ y $k+\dd k$ es proporcional al volumen de una capa esférica en $d$ dimensiones, $k^{d-1}\,\dd k$. Con $\omega=ck$:

$$g(\omega)=A_d\,\omega^{d-1}$$

En $d=3$ es el $\omega^2$ conocido. Es **verdadera**.

**Energía media de un modo (II).** Un modo con $n$ fotones tiene energía $n\hbar\omega$, con $n=0,1,2,\ldots$. Con $x=\hbar\omega/(k_BT)$, el promedio es

$$\langle\varepsilon\rangle=\hbar\omega\,\frac{\sum_nn\,e^{-nx}}{\sum_ne^{-nx}}=\frac{\hbar\omega}{e^x-1}$$

El denominador lleva $-1$, no $+1$. Es **falsa**.

**Potencial químico (III).** Las paredes absorben y emiten fotones, así que su número no está fijo. En el equilibrio, $N$ toma el valor que minimiza la energía libre, $\partial F/\partial N=0$, y esa derivada es $\mu$. Entonces $\mu=0$. Es **verdadera**.

**Energía total (IV).** Reemplazamos $g$ y $\langle\varepsilon\rangle$:

$$u=\int_0^\infty A_d\,\omega^{d-1}\,\frac{\hbar\omega}{e^{\hbar\omega/k_BT}-1}\,\dd\omega$$

Con $\omega=k_BTx/\hbar$, la potencia $\omega^d$ aporta $T^d$ y $\dd\omega$ aporta otro factor $T$:

$$\begin{aligned}u&=A_d\hbar\left(\frac{k_BT}{\hbar}\right)^{d+1}\int_0^\infty\frac{x^d}{e^x-1}\,\dd x\\&\propto T^{d+1}\end{aligned}$$

El exponente es $d+1$, no $2d-2$. Es **falsa**.

Solo I y III son verdaderas.

**Comprobación.** En $d=3$, $T^{d+1}=T^4$, la ley de Stefan-Boltzmann. Ahí $2d-2$ también vale 4, y por eso la afirmación IV parece correcta.
