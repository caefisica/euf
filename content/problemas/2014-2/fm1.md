---
title: Rotación y vibración de una molécula diatómica
topics: [moleculas]
---

# pt

Considere um gás de moléculas diatômicas com frequência de oscilação $\omega$ e momento de inércia $I$. À temperatura ambiente, as energias dos estados moleculares vibracionais são muito maiores do que $k_BT$. Portanto, a maioria das moléculas se encontra no estado vibracional de menor energia. Por outro lado, a energia característica dos estados rotacionais é muito menor do que $k_BT$. A energia rotacional-vibracional $E(n,\ell)$ do estado de uma molécula diatômica é caraterizada pelo número quântico $n$, para a energia vibracional, e pelo número quântico $\ell$, para a energia rotacional.

(a) Escreva $E(n,\ell)$ para $n=0$ e $\ell$ qualquer.

(b) Suponha que uma molécula sofra uma transição de um estado inicial com $n=0$ e $\ell$ qualquer para um estado excitado com $n=1$. Determine as duas energias totais permitidas para a molécula após a transição, lembrando que a regra de seleção impõe $\Delta\ell=\pm1$. Calcule a diferença de energia entre esses dois estados permitidos e o estado inicial, bem como as respectivas frequências de transição.

(c) Considere o estado da molécula no qual $n=0$ e $\ell$ qualquer. Sabendo que a degenerescência do estado é $2\ell+1$, determine a população do estado rotacional-vibracional, $N(E)$, como função de $E$, a partir da distribuição de Boltzmann.

(d) Para $n=0$, o estado $\ell=0$ não é o estado mais populado à temperatura ambiente. Para pequenos valores de $\ell$, a população do estado aumenta ligeiramente em relação a $\ell=0$ por causa do aumento da densidade de estados. Para grandes valores de $\ell$, a população diminui por causa do fator de Boltzmann. Determine o valor de $\ell$ para o qual a população é máxima.

# es

Considera un gas de moléculas diatómicas con frecuencia de oscilación $\omega$ y momento de inercia $I$. A temperatura ambiente, las energías de los estados moleculares vibracionales son mucho mayores que $k_BT$. Por eso, la mayoría de las moléculas está en el estado vibracional de menor energía. En cambio, la energía característica de los estados rotacionales es mucho menor que $k_BT$. La energía rotacional-vibracional $E(n,\ell)$ del estado de una molécula diatómica se caracteriza por el número cuántico $n$, para la energía vibracional, y por el número cuántico $\ell$, para la energía rotacional.

(a) Escribe $E(n,\ell)$ para $n=0$ y $\ell$ cualquiera.

(b) Una molécula sufre una transición de un estado inicial con $n=0$ y $\ell$ cualquiera a un estado excitado con $n=1$. Determina las dos energías totales permitidas para la molécula después de la transición; recuerda que la regla de selección impone $\Delta\ell=\pm1$. Calcula la diferencia de energía entre esos dos estados permitidos y el estado inicial, y las respectivas frecuencias de transición.

(c) Considera el estado de la molécula con $n=0$ y $\ell$ cualquiera. La degeneración del estado es $2\ell+1$. Determina la población del estado rotacional-vibracional, $N(E)$, en función de $E$, a partir de la distribución de Boltzmann.

(d) Para $n=0$, el estado $\ell=0$ no es el más poblado a temperatura ambiente. Para valores pequeños de $\ell$, la población aumenta ligeramente respecto de $\ell=0$ por el aumento de la densidad de estados. Para valores grandes de $\ell$, la población disminuye por el factor de Boltzmann. Determina el valor de $\ell$ para el que la población es máxima.

# pistas

(a) Suma la energía de un oscilador armónico y la de un rotor rígido, $L^2/2I$.

(b) Evalúa la energía con $n=1$ y $\ell\pm1$, y resta la inicial.

(c) La población es la degeneración por $e^{-E/k_BT}$. Despeja $2\ell+1$ en función de $E$.

(d) Trata $\ell$ como continuo y deriva la población.

# resultados

(a) $E(0,\ell)=\dfrac{\hbar\omega}2+\dfrac{\hbar^2\ell(\ell+1)}{2I}$

(b) Con la energía inicial de (a):

- $\ell\to\ell+1$: $E=\dfrac{3\hbar\omega}2+\dfrac{\hbar^2(\ell+1)(\ell+2)}{2I}$, $\Delta E=\hbar\omega+\dfrac{\hbar^2(\ell+1)}I$
- $\ell\to\ell-1$ (solo si $\ell\geq1$): $E=\dfrac{3\hbar\omega}2+\dfrac{\hbar^2\ell(\ell-1)}{2I}$, $\Delta E=\hbar\omega-\dfrac{\hbar^2\ell}I$
- frecuencias angulares: $\Delta E/\hbar$

(c) $N(E)=N_0\sqrt{1+\dfrac{8I}{\hbar^2}\bigg(E-\dfrac{\hbar\omega}2\bigg)}\allowbreak\,e^{-(E-\hbar\omega/2)/k_BT}$, donde $N_0$ es la población de $\ell=0$

(d) El entero más cercano a $\ell=\dfrac{\sqrt{Ik_BT}}\hbar-\dfrac12$

# solución

(a) La vibración es un oscilador armónico, con energía $\hbar\omega(n+\frac12)$. La rotación es un rotor rígido, con energía $L^2/2I$ y $L^2=\hbar^2\ell(\ell+1)$:

$$E(n,\ell)=\hbar\omega\bigg(n+\frac12\bigg)+\frac{\hbar^2\ell(\ell+1)}{2I}$$

Con $n=0$:

$$E(0,\ell)=\frac{\hbar\omega}2+\frac{\hbar^2\ell(\ell+1)}{2I}$$

(b) **Energías finales.** Con $n=1$ y $\ell\pm1$:

$$E(1,\ell+1)=\frac{3\hbar\omega}2+\frac{\hbar^2(\ell+1)(\ell+2)}{2I}$$

$$E(1,\ell-1)=\frac{3\hbar\omega}2+\frac{\hbar^2(\ell-1)\ell}{2I}$$

La segunda exige $\ell\geq1$.

**Diferencias.** Al restar $E(0,\ell)$ quedan los productos de $\ell$:

$$(\ell+1)(\ell+2)-\ell(\ell+1)=2(\ell+1)$$

$$(\ell-1)\ell-\ell(\ell+1)=-2\ell$$

$$\Delta E_+=\hbar\omega+\frac{\hbar^2(\ell+1)}I$$

$$\Delta E_-=\hbar\omega-\frac{\hbar^2\ell}I$$

**Frecuencias angulares.** Con $\omega_\pm=\Delta E_\pm/\hbar$:

$$\omega_+=\omega+\frac{\hbar(\ell+1)}I$$

$$\omega_-=\omega-\frac{\hbar\ell}I$$

Al dividir entre $2\pi$ se obtienen en hertz. El espectro tiene líneas a ambos lados de $\omega$, separadas $\hbar/I$, y ninguna en $\omega$.

(c) **Boltzmann.** La población es la degeneración por el factor de Boltzmann. Con $N_0$ la población de $\ell=0$:

$$N=N_0(2\ell+1)\,e^{-(E-\hbar\omega/2)/k_BT}$$

**En función de $E$.** De (a):

$$\ell(\ell+1)=\frac{2I}{\hbar^2}\bigg(E-\frac{\hbar\omega}2\bigg)$$

Como $(2\ell+1)^2=4\ell(\ell+1)+1$:

$$2\ell+1=\sqrt{1+\frac{8I}{\hbar^2}\bigg(E-\frac{\hbar\omega}2\bigg)}$$

$$N(E)=N_0\sqrt{1+\frac{8I}{\hbar^2}\bigg(E-\frac{\hbar\omega}2\bigg)}\allowbreak\;e^{-(E-\hbar\omega/2)/k_BT}$$

(d) Como $\hbar^2/2I\ll k_BT$, los niveles están muy juntos y $\ell$ se trata como continuo. Se define $\alpha=\hbar^2/2Ik_BT$:

$$N(\ell)=N_0(2\ell+1)\,e^{-\alpha\ell(\ell+1)}$$

$$\frac{dN}{d\ell}=N_0\big[2-\alpha(2\ell+1)^2\big]e^{-\alpha\ell(\ell+1)}=0$$

$$2\ell+1=\sqrt{\frac2\alpha}=\frac{2\sqrt{Ik_BT}}\hbar$$

$$\ell_{\max}=\frac{\sqrt{Ik_BT}}\hbar-\frac12$$

El nivel más poblado es el entero más cercano. Crece con la temperatura como $\sqrt T$.
