---
title: Dos caminos a la ley de Stefan-Boltzmann
topics: [gases-cuanticos, potenciales]
---

# pt

A lei de Stefan-Boltzmann diz que a densidade de energia total do campo eletromagnético dentro de uma cavidade em equilíbrio térmico é dada por

$$u(T)=aT^4,$$

onde $a$ é uma constante.

(a) Podemos derivar a lei de Stefan-Boltzmann usando argumentos termodinâmicos. Sabendo que, em equilíbrio termodinâmico, a densidade de energia da radiação independe do material que forma as paredes, podemos concluir que qualquer variável extensiva da radiação em uma cavidade deverá ser proporcional ao volume da cavidade e depender apenas da temperatura. Em particular, a energia interna e a entropia da radiação serão $U=u(T)V$ e $S=s(T)V$, respectivamente. Podemos usar o eletromagnetismo clássico para calcular a pressão de radiação nas paredes da cavidade. Ela tem a forma de $P=\dfrac{u(T)}3$. Usando essas informações e a primeira lei da termodinâmica, demonstre a lei de Stefan-Boltzmann.

(b) Agora obtenha esse resultado usando física estatística, assumindo que a radiação eletromagnética é um gás de fótons.

**i.** Calcule a função de partição, $Z$, e mostre que o número médio de fótons com energia $\epsilon_j$ é

$$\bar n_j=-\frac1\beta\frac{\partial\ln Z}{\partial\epsilon_j}=\frac1{e^{\beta\epsilon_j}-1},$$

onde $\beta=\dfrac1{k_BT}$.

**ii.** Obtenha a lei de Stefan-Boltzmann. Você pode usar que o número total de fótons por unidade de volume e frequência entre $[\omega,\omega+d\omega]$ é dado por

$$g(\omega)\,d\omega=\kappa\,\frac{\omega^2\,d\omega}{e^{\beta\epsilon_\omega}-1},$$

onde $\kappa$ é uma constante e $\epsilon_\omega=\hbar\omega$ é a energia de um fóton.

# es

La ley de Stefan-Boltzmann dice que la densidad de energía total del campo electromagnético dentro de una cavidad en equilibrio térmico es

$$u(T)=aT^4,$$

donde $a$ es una constante.

(a) Podemos derivar la ley de Stefan-Boltzmann con argumentos termodinámicos. Como en equilibrio termodinámico la densidad de energía de la radiación no depende del material de las paredes, podemos concluir que cualquier variable extensiva de la radiación en una cavidad debe ser proporcional al volumen de la cavidad y depender solo de la temperatura. En particular, la energía interna y la entropía de la radiación serán $U=u(T)V$ y $S=s(T)V$, respectivamente. Podemos usar el electromagnetismo clásico para calcular la presión de radiación en las paredes de la cavidad. Tiene la forma $P=\dfrac{u(T)}3$. Con esta información y la primera ley de la termodinámica, demuestra la ley de Stefan-Boltzmann.

(b) Ahora obtén ese resultado con física estadística, suponiendo que la radiación electromagnética es un gas de fotones.

**i.** Calcula la función de partición, $Z$, y muestra que el número medio de fotones con energía $\epsilon_j$ es

$$\bar n_j=-\frac1\beta\frac{\partial\ln Z}{\partial\epsilon_j}=\frac1{e^{\beta\epsilon_j}-1},$$

donde $\beta=\dfrac1{k_BT}$.

**ii.** Obtén la ley de Stefan-Boltzmann. Puedes usar que el número total de fotones por unidad de volumen y frecuencia entre $[\omega,\omega+d\omega]$ es

$$g(\omega)\,d\omega=\kappa\,\frac{\omega^2\,d\omega}{e^{\beta\epsilon_\omega}-1},$$

donde $\kappa$ es una constante y $\epsilon_\omega=\hbar\omega$ es la energía de un fotón.

# pistas

(a) Escribe $dU=T\,dS-P\,dV$ con $U=uV$ y $S=sV$. Iguala por separado los términos con $dV$ y con $dT$.

(b) El número de fotones no es fijo: cada $n_j$ va de $0$ a $\infty$ y la suma es geométrica. Para **ii**, integra $\hbar\omega\,g(\omega)$ con $x=\beta\hbar\omega$.

# resultados

(a) Tu respuesta debe pasar por estos pasos:

- del término en $dV$: $s=\dfrac{4u}{3T}$
- del término en $dT$: $\dfrac{du}{dT}=T\,\dfrac{ds}{dT}$
- juntos: $\dfrac{du}u=4\,\dfrac{dT}T$, que da $u=aT^4$

(b) **i.** $Z=\displaystyle\prod_j\dfrac1{1-e^{-\beta\epsilon_j}}$. Tu respuesta debe derivar $\ln Z$ respecto a $\epsilon_j$.

**ii.** $u=aT^4$, con $a=\dfrac{\kappa k_B^4}{\hbar^3}\displaystyle\int_0^\infty\dfrac{x^3dx}{e^x-1}\allowbreak=\dfrac{\pi^4\kappa k_B^4}{15\hbar^3}$

# solución

(a) **Primera ley.** En un proceso reversible $dU=T\,dS-P\,dV$. Con $U=uV$, $S=sV$ y $P=u/3$:

$$V\,du+u\,dV=TV\,ds+Ts\,dV-\frac u3\,dV$$

**Términos en $dV$.** $T$ y $V$ son independientes, y $u$ y $s$ dependen solo de $T$. Se iguala cada término por separado:

$$u=Ts-\frac u3\;\Rightarrow\;s=\frac{4u}{3T}$$

**Términos en $dT$.**

$$\frac{du}{dT}=T\,\frac{ds}{dT}$$

**Juntos.** Se deriva $s=4u/3T$:

$$\frac{ds}{dT}=\frac4{3T}\frac{du}{dT}-\frac{4u}{3T^2}$$

$$\frac{du}{dT}=\frac43\frac{du}{dT}-\frac{4u}{3T}$$

$$\frac13\frac{du}{dT}=\frac{4u}{3T}\;\Rightarrow\;\frac{du}u=4\,\frac{dT}T$$

**Integración.** $\ln u=4\ln T+\text{cte}$:

$$u(T)=aT^4$$

(b) **i. Función de partición.** Un estado queda definido por el número de fotones $n_j=0,1,2,\ldots$ en cada modo $j$, con energía $\sum_jn_j\epsilon_j$. No hay restricción sobre el número total, así que $Z$ es un producto:

$$Z=\prod_j\sum_{n_j=0}^\infty e^{-\beta\epsilon_jn_j}=\prod_j\frac1{1-e^{-\beta\epsilon_j}}$$

**Número medio.** Al derivar $\ln Z$ respecto a $\epsilon_j$ baja un factor $-\beta n_j$:

$$\bar n_j=\frac1Z\sum n_j\,e^{-\beta\sum_kn_k\epsilon_k}=-\frac1\beta\frac{\partial\ln Z}{\partial\epsilon_j}$$

Con $\ln Z=-\sum_j\ln\big(1-e^{-\beta\epsilon_j}\big)$:

$$\bar n_j=\frac{e^{-\beta\epsilon_j}}{1-e^{-\beta\epsilon_j}}=\frac1{e^{\beta\epsilon_j}-1}$$

**ii. Densidad de energía.** Cada fotón aporta $\hbar\omega$:

$$u=\int_0^\infty\hbar\omega\,g(\omega)\,d\omega=\kappa\hbar\int_0^\infty\frac{\omega^3\,d\omega}{e^{\beta\hbar\omega}-1}$$

**Cambio de variable.** Con $x=\beta\hbar\omega$, $\omega=xk_BT/\hbar$:

$$u=\kappa\hbar\bigg(\frac{k_BT}\hbar\bigg)^4\int_0^\infty\frac{x^3\,dx}{e^x-1}$$

La integral es un número, $\pi^4/15$. Toda la temperatura está en $T^4$:

$$u=aT^4,\qquad a=\frac{\pi^4\kappa k_B^4}{15\hbar^3}$$
