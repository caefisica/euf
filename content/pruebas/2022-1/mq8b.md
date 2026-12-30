---
title: Qué valores esperados cambian en el hidrógeno, con momento lineal
topics: [hidrogeno, evolucion]
paper: false
---
# pt
Sem levar em conta o spin, as autofunções de energia do elétron em um átomo de hidrogênio são representadas por $\phi_{nlm}$, sendo $n$ o número quântico principal e $l$ e $m$ os números quânticos de momentum angular. Se no instante inicial ($t=0$) a função de onda do elétron é dada por

$$\psi(\vec r,0)=N\left[7\phi_{100}(\vec r)-3\phi_{211}(\vec r)\right.$$

$$\left.-\,5\phi_{210}(\vec r)+i\phi_{21-1}(\vec r)\right],$$

onde $N$ é uma constante de normalização, e sendo $\mean E$, $\mean{L_z}$, $\mean{L^2}$, e $\mean{\vec p}$ os valores esperados da energia, da componente $z$ do momentum angular, do quadrado do operador momentum angular e do vetor momentum linear do elétron, escolha abaixo a alternativa correta.

- [x] Apenas $\mean{\vec p}$ varia no tempo.
- [ ] Apenas $\mean E$ não varia no tempo.
- [ ] Apenas $\mean{L_z}$ e $\mean{L^2}$ não variam no tempo.
- [ ] Todas as quantidades enunciadas variam no tempo, pois o estado do elétron não é um autoestado de energia.
- [ ] Apenas $\mean E$ e $\mean{L^2}$ não variam no tempo.

# es
Sin tener en cuenta el espín, las autofunciones de energía del electrón en un átomo de hidrógeno se representan por $\phi_{nlm}$, donde $n$ es el número cuántico principal y $l$ y $m$ son los números cuánticos de momento angular. En el instante inicial ($t=0$), la función de onda del electrón es

$$\psi(\vec r,0)=N\left[7\phi_{100}(\vec r)-3\phi_{211}(\vec r)\right.$$

$$\left.-\,5\phi_{210}(\vec r)+i\phi_{21-1}(\vec r)\right],$$

donde $N$ es una constante de normalización. Si $\mean E$, $\mean{L_z}$, $\mean{L^2}$ y $\mean{\vec p}$ son los valores esperados de la energía, de la componente $z$ del momento angular, del cuadrado del operador momento angular y del vector momento lineal del electrón, elige la alternativa correcta.

- [x] Solo $\mean{\vec p}$ varía en el tiempo.
- [ ] Solo $\mean E$ no varía en el tiempo.
- [ ] Solo $\mean{L_z}$ y $\mean{L^2}$ no varían en el tiempo.
- [ ] Todas las cantidades mencionadas varían en el tiempo, porque el estado del electrón no es un autoestado de energía.
- [ ] Solo $\mean E$ y $\mean{L^2}$ no varían en el tiempo.

# pistas
1. ¿Cómo sabes si el valor esperado de un observable se conserva, sea cual sea el estado?
2. Revisa cuáles de los cuatro operadores conmutan con el hamiltoniano del hidrógeno.
3. Para el que no conmuta, mira si hay términos cruzados entre $n=1$ y $n=2$ que no se anulen.

# errores

1. $\mean{L_z}$ y $\mean{L^2}$ tampoco varían. Los dos operadores conmutan con $H$, igual que $H$ consigo mismo.
2. $\mean E$ tampoco varía. Las probabilidades de medir $E_1$ y $E_2$ son constantes en cualquier estado.
3. Que el estado no sea autoestado de energía no basta. $H$, $L_z$ y $L^2$ conmutan con $H$, así que sus valores esperados son constantes.
4. $\mean{L_z}$ tampoco varía. El potencial es central, así que $L_z$ conmuta con $H$.

# solución
Un valor esperado puede cambiar en el tiempo solo si su operador no conmuta con el hamiltoniano. Para un operador $Q$ que no depende del tiempo,

$$\frac{\dd\mean Q}{\dd t}=\frac{i}{\hbar}\mean{[H,Q]}$$

Si $[H,Q]=0$, $\mean Q$ es constante en cualquier estado.

**Energía.** $H$ conmuta consigo mismo, y $\mean E$ es constante.

**$L_z$ y $L^2$.** El potencial del hidrógeno, $-e^2/4\pi\epsilon_0r$, es central. Por eso $H$ conmuta con $L_z$ y con $L^2$, y sus valores esperados son constantes.

**Momento lineal.** $\vec p$ no conmuta con $H$, porque el potencial depende de la posición. Eso permite que $\mean{\vec p}$ cambie, y falta ver si cambia en este estado. El estado mezcla $\phi_{100}$, de energía $E_1$, con tres estados de $n=2$, de energía $E_2$. Con las fases,

$$\begin{aligned}\psi(\vec r,t)={}&7N\,e^{-iE_1t/\hbar}\,\phi_{100}\\&+N\,e^{-iE_2t/\hbar}\,\chi\end{aligned}$$

$$\chi=-3\phi_{211}-5\phi_{210}+i\phi_{21-1}$$

En $\mean{\vec p}$ hay dos clases de términos:

- Entre estados con el mismo $l$ la integral es cero. $\vec r$ y $\vec p$ cambian de signo al invertir el espacio, y el producto de dos funciones de igual $l$ no cambia.
- Entre $\phi_{100}$, con $l=0$, y los estados $\phi_{21m}$, con $l=1$, la integral no es cero. Es la misma que permite la transición con emisión de luz entre $2p$ y $1s$.

Los términos que quedan llevan la fase

$$e^{-i(E_2-E_1)t/\hbar}$$

o su conjugada. $\mean{\vec p}$ oscila con frecuencia angular $(E_2-E_1)/\hbar$.

Solo $\mean{\vec p}$ varía en el tiempo.

**Comprobación.** Las probabilidades de cada autoestado no dependen del tiempo. La suma de los cuadrados de los coeficientes es $49+9+25+1=84$, y son $49/84$, $9/84$, $25/84$ y $1/84$. Con ellas, $\mean{L_z}=(9-1)\hbar/84=2\hbar/21$ y $\mean{L^2}=2\hbar^2(35/84)=5\hbar^2/6$, siempre iguales. Además, $\mean{\vec p}=m_e\,\dd\mean{\vec r}/\dd t$, y $\mean{\vec r}$ oscila por los mismos términos cruzados.

**Error común.** Pensar que todo varía porque el estado no es un autoestado de energía. Lo que conmuta con $H$ se conserva en cualquier estado.
