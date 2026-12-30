---
title: El oscilador armónico en dos dimensiones
topics: [oscilador, evolucion, formalismo]
---

# pt

Considere um oscilador harmônico quântico unidimensional de massa $m$ e frequência angular $\omega$, descrito pelo hamiltoniano

$$\hat H=\frac{\hat p_x^2}{2m}+\frac12m\omega^2\hat x^2,$$

onde $\hat x$ e $\hat p_x$ são os operadores canônicos conjugados de posição e momento linear da partícula, respectivamente. Os autoestados de energia são denotados por $|n\rangle$ ($n=0,1,\dots$), com os correspondentes autovalores $E_n=(n+\frac12)\hbar\omega$. Esse problema também pode ser formulado em termos de operadores não hermitianos $\hat a$ e $\hat a^\dagger$, sendo $\hat a^\dagger$ o adjunto hermitiano de $\hat a$ e

$$\hat a=\sqrt{\frac{m\omega}{2\hbar}}\,\hat x+\frac i{\sqrt{2m\hbar\omega}}\,\hat p_x.$$

Verifica-se que a ação desses operadores sobre os autoestados de energia satisfaz as relações

$$\hat a|n\rangle=\sqrt n|n-1\rangle,\quad\hat a^\dagger|n\rangle=\sqrt{n+1}|n+1\rangle.$$

(a) Obtenha a relação de comutação entre $\hat a$ e $\hat a^\dagger$ e reescreva o hamiltoniano em termos de $\hat a$ e $\hat a^\dagger$. Por que o operador $\hat N\equiv\hat a^\dagger\hat a$ é denominado *operador número*?

(b) Considere agora um **oscilador harmônico bidimensional**, cujo hamiltoniano é dado por

$$\hat H_2=\frac{\hat p_x^2}{2m}+\frac{\hat p_y^2}{2m}\allowbreak+\frac12m\omega_x^2\hat x^2+\frac12m\omega_y^2\hat y^2$$

Apresente argumentos que justifiquem o fato de que os autoestados de energia do problema bidimensional podem ser escritos como $|n_x,n_y\rangle\equiv|n_x\rangle\otimes|n_y\rangle$, com $|n_x\rangle$ e $|n_y\rangle$ sendo autoestados de osciladores harmônicos unidimensionais de frequências angulares $\omega_x$ e $\omega_y$, respectivamente. Obtenha os autovalores de energia $E_{n_xn_y}$ do problema bidimensional.

(c) Suponha que o estado da partícula no instante $t=0$ seja dado por

$$\begin{aligned}&|\psi(t=0)\rangle=\frac1{\sqrt5}\Big(|n_x=2,n_y=0\rangle\\&\qquad+2|n_x=1,n_y=1\rangle\Big).\end{aligned}$$

Escreva o estado $|\psi(t)\rangle$ para um tempo genérico $t>0$. Se uma medição da energia total do sistema for feita em um instante $t'>0$, qual é a probabilidade de o estado logo após a medição apresentar valor esperado de $\hat p_x^2$ dado por $\langle p_x^2\rangle=5m\hbar\omega_x/2$?

(d) Para o caso do potencial isotrópico ($\omega_x=\omega_y\equiv\omega$), determine o grau de degenerescência do $n$-ésimo estado excitado.

# es

Considera un oscilador armónico cuántico unidimensional de masa $m$ y frecuencia angular $\omega$, descrito por el hamiltoniano

$$\hat H=\frac{\hat p_x^2}{2m}+\frac12m\omega^2\hat x^2,$$

donde $\hat x$ y $\hat p_x$ son los operadores canónicos conjugados de posición y momento lineal de la partícula. Los autoestados de energía son $|n\rangle$ ($n=0,1,\dots$), con autovalores $E_n=(n+\frac12)\hbar\omega$. El problema también se puede formular con los operadores no hermíticos $\hat a$ y $\hat a^\dagger$, donde $\hat a^\dagger$ es el adjunto hermítico de $\hat a$ y

$$\hat a=\sqrt{\frac{m\omega}{2\hbar}}\,\hat x+\frac i{\sqrt{2m\hbar\omega}}\,\hat p_x.$$

La acción de estos operadores sobre los autoestados de energía cumple

$$\hat a|n\rangle=\sqrt n|n-1\rangle,\quad\hat a^\dagger|n\rangle=\sqrt{n+1}|n+1\rangle.$$

(a) Obtén la relación de conmutación entre $\hat a$ y $\hat a^\dagger$, y reescribe el hamiltoniano en términos de $\hat a$ y $\hat a^\dagger$. ¿Por qué el operador $\hat N\equiv\hat a^\dagger\hat a$ se llama *operador número*?

(b) Considera ahora un **oscilador armónico bidimensional**, con hamiltoniano

$$\hat H_2=\frac{\hat p_x^2}{2m}+\frac{\hat p_y^2}{2m}\allowbreak+\frac12m\omega_x^2\hat x^2+\frac12m\omega_y^2\hat y^2$$

Da argumentos que justifiquen que los autoestados de energía del problema bidimensional se pueden escribir como $|n_x,n_y\rangle\equiv|n_x\rangle\otimes|n_y\rangle$, donde $|n_x\rangle$ y $|n_y\rangle$ son autoestados de osciladores armónicos unidimensionales de frecuencias angulares $\omega_x$ y $\omega_y$, respectivamente. Obtén los autovalores de energía $E_{n_xn_y}$ del problema bidimensional.

(c) Supón que el estado de la partícula en el instante $t=0$ es

$$\begin{aligned}&|\psi(t=0)\rangle=\frac1{\sqrt5}\Big(|n_x=2,n_y=0\rangle\\&\qquad+2|n_x=1,n_y=1\rangle\Big).\end{aligned}$$

Escribe el estado $|\psi(t)\rangle$ para un tiempo cualquiera $t>0$. Si se mide la energía total del sistema en un instante $t'>0$, ¿cuál es la probabilidad de que el estado justo después de la medición tenga el valor esperado $\langle p_x^2\rangle=5m\hbar\omega_x/2$?

(d) Para el potencial isotrópico ($\omega_x=\omega_y\equiv\omega$), determina el grado de degeneración del $n$-ésimo estado excitado.

# pistas

(a) Usa $[\hat x,\hat p_x]=i\hbar$. Luego calcula $\hat a^\dagger\hat a$ y compáralo con $\hat H$.

(b) $\hat H_2$ es la suma de una parte que solo actúa sobre $x$ y otra que solo actúa sobre $y$.

(c) En un autoestado $|n\rangle$, la energía cinética media es la mitad de la energía total. ¿Qué $n_x$ da $5m\hbar\omega_x/2$?

(d) ¿Cuántos pares $(n_x,n_y)$ suman $n$?

# resultados

(a) $[\hat a,\hat a^\dagger]=1$ y $\hat H=\hbar\omega\left(\hat a^\dagger\hat a+\frac12\right)$. $\hat N$ se llama así porque $\hat N|n\rangle=n|n\rangle$: cuenta los cuantos de energía del estado.

(b) $E_{n_xn_y}=\hbar\omega_x\left(n_x+\frac12\right)\allowbreak+\hbar\omega_y\left(n_y+\frac12\right)$. Tu argumento debe decir que $\hat H_2=\hat H_x+\hat H_y$, donde cada parte actúa sobre una sola coordenada y las dos conmutan.

(c) El estado es:

$$\begin{aligned}&|\psi(t)\rangle=\frac1{\sqrt5}\Big(e^{-i(5\omega_x+\omega_y)t/2}|2,0\rangle\\&\qquad+2e^{-3i(\omega_x+\omega_y)t/2}|1,1\rangle\Big)\end{aligned}$$

La probabilidad es $\dfrac15$, si $\omega_x\ne\omega_y$.

(d) $n+1$

# solución

(a) **Conmutador.** Escribimos $\hat a=\alpha\hat x+i\beta\hat p_x$ y $\hat a^\dagger=\alpha\hat x-i\beta\hat p_x$, con $\alpha=\sqrt{m\omega/2\hbar}$ y $\beta=1/\sqrt{2m\hbar\omega}$. Su producto es $\alpha\beta=1/2\hbar$. Los conmutadores de $\hat x$ y de $\hat p_x$ consigo mismos son cero:

$$[\hat a,\hat a^\dagger]=-i\alpha\beta[\hat x,\hat p_x]+i\alpha\beta[\hat p_x,\hat x]$$

$$[\hat a,\hat a^\dagger]=-2i\alpha\beta\cdot i\hbar=2\hbar\alpha\beta=1$$

**Hamiltoniano.** Multiplicamos los dos operadores:

$$\hat a^\dagger\hat a=\alpha^2\hat x^2+\beta^2\hat p_x^2+i\alpha\beta[\hat x,\hat p_x]$$

$$\hat a^\dagger\hat a=\frac{m\omega}{2\hbar}\hat x^2+\frac{\hat p_x^2}{2m\hbar\omega}-\frac12=\frac{\hat H}{\hbar\omega}-\frac12$$

$$\hat H=\hbar\omega\left(\hat a^\dagger\hat a+\frac12\right)$$

**Operador número.** Aplicamos las relaciones del enunciado:

$$\hat a^\dagger\hat a|n\rangle=\sqrt n\,\hat a^\dagger|n-1\rangle=n|n\rangle$$

Su autovalor es el número $n$ de cuantos $\hbar\omega$ que tiene el estado.

(b) **Separación.** Agrupamos los términos, $\hat H_2=\hat H_x+\hat H_y$. $\hat H_x$ contiene solo $\hat x$ y $\hat p_x$, y $\hat H_y$ solo $\hat y$ y $\hat p_y$. Operadores de coordenadas distintas conmutan, así que $[\hat H_x,\hat H_y]=0$ y las dos partes tienen autoestados comunes.

**Autoestados.** $\hat H_x$ actúa solo sobre $|n_x\rangle$ y $\hat H_y$ solo sobre $|n_y\rangle$:

$$\hat H_2|n_x,n_y\rangle=(E_{n_x}+E_{n_y})|n_x,n_y\rangle$$

$$E_{n_xn_y}=\hbar\omega_x\left(n_x+\frac12\right)+\hbar\omega_y\left(n_y+\frac12\right)$$

Los $|n_x\rangle$ forman una base para $x$ y los $|n_y\rangle$ una para $y$. Sus productos forman una base del problema completo, así que no faltan autoestados.

(c) **Evolución.** Cada autoestado gana la fase $e^{-iEt/\hbar}$. Las energías son:

$$E_{20}=\frac\hbar2(5\omega_x+\omega_y),\quad E_{11}=\frac{3\hbar}2(\omega_x+\omega_y)$$

$$\begin{aligned}&|\psi(t)\rangle=\frac1{\sqrt5}\Big(e^{-i(5\omega_x+\omega_y)t/2}|2,0\rangle\\&\qquad+2e^{-3i(\omega_x+\omega_y)t/2}|1,1\rangle\Big)\end{aligned}$$

**Valor de $\langle p_x^2\rangle$.** En el oscilador, la energía cinética media es la mitad de la total:

$$\frac{\langle p_x^2\rangle}{2m}=\frac{\hbar\omega_x}2\left(n_x+\frac12\right)$$

$$\langle p_x^2\rangle=m\hbar\omega_x\left(n_x+\frac12\right)$$

El valor $5m\hbar\omega_x/2$ corresponde a $n_x=2$.

**Probabilidad.** Si $\omega_x\ne\omega_y$, las dos energías son distintas y la medición deja el sistema en uno de los dos estados. La probabilidad de $|2,0\rangle$ no depende de $t'$:

$$P=\left|\frac1{\sqrt5}\right|^2=\frac15$$

**Caso $\omega_x=\omega_y$.** Las dos energías son iguales, la medición no separa los estados y ese valor de $\langle p_x^2\rangle$ no aparece.

(d) Con $\omega_x=\omega_y=\omega$, la energía depende solo de la suma:

$$E=\hbar\omega(n_x+n_y+1)$$

El $n$-ésimo estado excitado tiene $n_x+n_y=n$. Podemos elegir $n_x=0,1,\dots,n$, y $n_y=n-n_x$ queda fijo. Son $n+1$ estados.
