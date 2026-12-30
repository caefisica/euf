---
title: Oscilador con campo eléctrico
topics: [perturbaciones, oscilador]
---

# pt

Considere a dinâmica quântica não relativística de um elétron (massa $m$ e carga $-e$) movendo-se ao longo do eixo $x$ num potencial de oscilador harmônico unidimensional com frequência angular $\omega$. O elétron também está sujeito a um campo elétrico $\vec E=E\hat x$ ao longo do mesmo eixo.

(a) Escreva a Hamiltoniana total do sistema.

(b) Sejam $|n\rangle$ $(n=0,1,2,\ldots)$ os auto-estados do oscilador harmônico. Vamos considerar agora o efeito do campo elétrico como uma pequena perturbação que modifica muito pouco as auto-energias e os auto-estados do oscilador harmônico. Seja $\hat V_E$ o termo da Hamiltoniana devido ao campo elétrico. Nesse caso, a correção da energia do primeiro estado excitado em **ordem linear** em $E$ é dada pelo valor médio de $\hat V_E$ em $|1\rangle$. Calcule essa correção.

(c) A correção do primeiro auto-estado excitado em ordem linear em $E$ é dada por

$$|\delta\psi_1^{(1)}\rangle=\sqrt{\frac\hbar{2m\omega}}\frac{eE}{\hbar\omega}\allowbreak\left(|0\rangle-\sqrt2|2\rangle\right).\quad(2)$$

A correção da energia do primeiro estado excitado em **ordem quadrática** em $E$ é dada pelo elemento de matriz de $\hat V_E$ entre $|1\rangle$ e o estado da Eq. (2). Calcule essa correção.

(d) Calcule as auto-energias exatas do sistema (oscilador harmônico mais campo elétrico) através de uma transformação de coordenadas. Compare o resultado exato com o cálculo perturbativo dos itens (b) e (c). Eles concordam? Por quê?

# es

Considera la dinámica cuántica no relativista de un electrón (masa $m$ y carga $-e$) que se mueve a lo largo del eje $x$ en un potencial de oscilador armónico unidimensional de frecuencia angular $\omega$. Sobre el electrón actúa también un campo eléctrico $\vec E=E\hat x$ a lo largo del mismo eje.

(a) Escribe el hamiltoniano total del sistema.

(b) Sean $|n\rangle$ $(n=0,1,2,\ldots)$ los autoestados del oscilador armónico. Consideremos ahora el efecto del campo eléctrico como una pequeña perturbación que modifica muy poco las autoenergías y los autoestados del oscilador. Sea $\hat V_E$ el término del hamiltoniano debido al campo eléctrico. En ese caso, la corrección de la energía del primer estado excitado en **orden lineal** en $E$ es el valor medio de $\hat V_E$ en $|1\rangle$. Calcula esa corrección.

(c) La corrección del primer autoestado excitado en orden lineal en $E$ es

$$|\delta\psi_1^{(1)}\rangle=\sqrt{\frac\hbar{2m\omega}}\frac{eE}{\hbar\omega}\allowbreak\left(|0\rangle-\sqrt2|2\rangle\right).\quad(2)$$

La corrección de la energía del primer estado excitado en **orden cuadrático** en $E$ es el elemento de matriz de $\hat V_E$ entre $|1\rangle$ y el estado de la ecuación (2). Calcula esa corrección.

(d) Calcula las autoenergías exactas del sistema (oscilador armónico más campo eléctrico) con una transformación de coordenadas. Compara el resultado exacto con el cálculo perturbativo de (b) y (c). ¿Coinciden? ¿Por qué?

# pistas

(a) La fuerza sobre el electrón es $-eE$. ¿Qué energía potencial da esa fuerza?

(b) Escribe $\hat x$ con $\hat a$ y $\hat a^\dagger$. ¿Pueden dejar $|1\rangle$ en $|1\rangle$?

(c) Calcula primero $\langle1|\hat x|0\rangle$ y $\langle1|\hat x|2\rangle$.

(d) Completa el cuadrado en $\hat x$. Queda otro oscilador, con el centro desplazado.

# resultados

(a) $\hat H=\dfrac{\hat p^2}{2m}+\dfrac{m\omega^2\hat x^2}2+eE\hat x$

(b) $\Delta E_1^{(1)}=0$

(c) $\Delta E_1^{(2)}=-\dfrac{e^2E^2}{2m\omega^2}$

(d) $E_n=\left(n+\dfrac12\right)\hbar\omega-\dfrac{e^2E^2}{2m\omega^2}$

Sí, coinciden. Tu respuesta debe decir que la energía exacta solo tiene un término en $E^2$, así que las correcciones de orden superior son cero.

# solución

(a) La energía potencial de una carga $-e$ en un campo $E\hat x$ es la que da la fuerza $-eE$:

$$-\frac{dV_E}{dx}=-eE\Rightarrow V_E=eEx$$

La sumamos al hamiltoniano del oscilador:

$$\hat H=\frac{\hat p^2}{2m}+\frac{m\omega^2\hat x^2}2+eE\hat x$$

(b) La posición, con los operadores de creación y destrucción, es:

$$\hat x=\sqrt{\frac\hbar{2m\omega}}\left(\hat a+\hat a^\dagger\right)$$

Sobre $|1\rangle$ dan $\hat a|1\rangle=|0\rangle$ y $\hat a^\dagger|1\rangle=\sqrt2|2\rangle$. Los dos son ortogonales a $|1\rangle$:

$$\Delta E_1^{(1)}=eE\langle1|\hat x|1\rangle=0$$

También se ve por simetría: la densidad de $|1\rangle$ es par, así que la posición media es cero.

(c) Calculamos $\Delta E_1^{(2)}=\langle1|\hat V_E|\delta\psi_1^{(1)}\rangle$. Hacen falta dos elementos de matriz.

$\hat a^\dagger|0\rangle=|1\rangle$ y $\hat a|2\rangle=\sqrt2|1\rangle$, así que:

$$\langle1|\hat x|0\rangle=\sqrt{\frac\hbar{2m\omega}},\quad\langle1|\hat x|2\rangle=\sqrt{\frac\hbar{2m\omega}}\sqrt2$$

Los combinamos como en la ecuación (2):

$$\langle1|\hat x\left(|0\rangle-\sqrt2|2\rangle\right)=\sqrt{\frac\hbar{2m\omega}}(1-2)$$

Entonces:

$$\Delta E_1^{(2)}=eE\cdot\sqrt{\frac\hbar{2m\omega}}\frac{eE}{\hbar\omega}\cdot\sqrt{\frac\hbar{2m\omega}}(-1)$$

$$\Delta E_1^{(2)}=-\frac{e^2E^2}{\hbar\omega}\cdot\frac\hbar{2m\omega}=-\frac{e^2E^2}{2m\omega^2}$$

(d) **Cambio de coordenada.** Completamos el cuadrado en el potencial:

$$\begin{aligned}&\frac{m\omega^2}2\hat x^2+eE\hat x\\&=\frac{m\omega^2}2\left(\hat x+\frac{eE}{m\omega^2}\right)^2-\frac{e^2E^2}{2m\omega^2}\end{aligned}$$

Definimos $\hat x'=\hat x+eE/(m\omega^2)$. Solo le sumamos una constante, así que $[\hat x',\hat p]=[\hat x,\hat p]=i\hbar$:

$$\hat H=\frac{\hat p^2}{2m}+\frac{m\omega^2}2\hat x'^2-\frac{e^2E^2}{2m\omega^2}$$

Es un oscilador con la misma frecuencia y el centro desplazado, más una constante:

$$E_n=\left(n+\frac12\right)\hbar\omega-\frac{e^2E^2}{2m\omega^2}$$

**Comparación.** La perturbación da para $n=1$:

$$\frac32\hbar\omega+0-\frac{e^2E^2}{2m\omega^2}$$

**Coincide con el valor exacto.** La energía exacta solo contiene $E$ al cuadrado. Por eso el segundo orden ya da todo el resultado, y las correcciones de orden superior son cero.
