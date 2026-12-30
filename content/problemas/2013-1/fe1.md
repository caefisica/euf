---
title: Oscilador armónico con una pared
topics: [ensembles]
---

# pt

Considere um oscilador harmônico unidimensional modificado, definido pela função hamiltoniana

$$\mathcal H=\frac{p^2}{2m}+V(x),$$

onde $V(x)=\frac12m\omega^2x^2$ para $x\geq0$, $V(x)=\infty$ para $x<0$. Ele encontra-se em equilíbrio térmico com um reservatório de calor a temperatura $T$.

(a) Justifique, em termos da paridade das autofunções do problema quântico, por que, devido às condições impostas, apenas os valores inteiros ímpares de $n$ são permitidos para as autoenergias deste oscilador, $\epsilon_n=(n+1/2)\hbar\omega$.

(b) Para a versão quântica, obtenha a função de partição canônica $z$ deste oscilador e a energia livre de Helmholtz associada $f$.

(c) Obtenha a energia interna média deste oscilador a partir de $u=-\partial\ln z/\partial\beta$.

(d) A partir da definição da energia interna média no ensemble canônico, $u\equiv\langle\epsilon_n\rangle$, demonstre a expressão $u=-\partial\ln z/\partial\beta$.

(e) Mostre que a função de partição canônica clássica deste oscilador é dada por $z_{class}=(2\beta\hbar\omega)^{-1}$. Determine a energia interna média clássica associada, $u_{class}\equiv\langle\mathcal H\rangle_{class}$.

# es

Considera un oscilador armónico unidimensional modificado, definido por la función hamiltoniana

$$\mathcal H=\frac{p^2}{2m}+V(x),$$

donde $V(x)=\frac12m\omega^2x^2$ para $x\geq0$, $V(x)=\infty$ para $x<0$. Está en equilibrio térmico con un reservorio de calor a temperatura $T$.

(a) Justifica, en términos de la paridad de las funciones propias del problema cuántico, por qué, debido a las condiciones impuestas, solo se permiten los valores enteros impares de $n$ para las energías propias de este oscilador, $\epsilon_n=(n+1/2)\hbar\omega$.

(b) Para la versión cuántica, obtén la función de partición canónica $z$ de este oscilador y la energía libre de Helmholtz asociada $f$.

(c) Obtén la energía interna media de este oscilador a partir de $u=-\partial\ln z/\partial\beta$.

(d) A partir de la definición de la energía interna media en el ensamble canónico, $u\equiv\langle\epsilon_n\rangle$, demuestra la expresión $u=-\partial\ln z/\partial\beta$.

(e) Muestra que la función de partición canónica clásica de este oscilador es $z_{class}=(2\beta\hbar\omega)^{-1}$. Determina la energía interna media clásica asociada, $u_{class}\equiv\langle\mathcal H\rangle_{class}$.

# pistas

(a) ¿Cuánto vale la función de onda en la pared, $x=0$? ¿Qué funciones propias del oscilador completo lo cumplen?

(b) Con $n=2j+1$, la suma es una serie geométrica.

(c) Deriva $\ln z$ respecto a $\beta$, término a término.

(d) Deriva $z=\sum_ne^{-\beta\epsilon_n}$ respecto a $\beta$.

(e) Integra $e^{-\beta\mathcal H}/h$ en todo $p$, pero solo en $x\geq0$.

# resultados

(a) Tu respuesta debe decir que $\psi(0)=0$, y que solo las funciones impares, con $n$ impar, se anulan en $x=0$.

(b) Con $\beta=1/k_BT$:

- $z=\dfrac{e^{-3\beta\hbar\omega/2}}{1-e^{-2\beta\hbar\omega}}$
- $f=\dfrac32\hbar\omega+k_BT\ln\big(1-e^{-2\beta\hbar\omega}\big)$

(c) $u=\dfrac32\hbar\omega+\dfrac{2\hbar\omega}{e^{2\beta\hbar\omega}-1}$

(d) Tu respuesta debe incluir $\dfrac{\partial z}{\partial\beta}=-\sum_n\epsilon_ne^{-\beta\epsilon_n}$.

(e) $u_{class}=k_BT$

# solución

(a) **Condición en la pared.** En $x<0$ el potencial es infinito y $\psi=0$. La función de onda es continua, así que $\psi(0)=0$.

**Dentro del pozo.** Para $x>0$ la ecuación es la del oscilador completo, y $\psi\to0$ cuando $x\to\infty$. Las soluciones son sus funciones propias $\psi_n$, limitadas a $x\geq0$.

**Paridad.** El potencial del oscilador completo es par, y $\psi_n(-x)=(-1)^n\psi_n(x)$:

- Con $n$ impar, $\psi_n(0)=-\psi_n(0)$, así que $\psi_n(0)=0$. Son válidas.
- Con $n$ par, $\psi_n(0)\neq0$. No son válidas. Si una función par se anulara en $x=0$, su derivada también sería nula ahí, y $\psi$ sería cero en todas partes.

(b) **Suma.** Con $n=2j+1$, $\epsilon=(2j+3/2)\hbar\omega$:

$$z=\sum_{j=0}^\infty e^{-\beta\hbar\omega(2j+3/2)}$$

$$z=e^{-3\beta\hbar\omega/2}\sum_{j=0}^\infty\big(e^{-2\beta\hbar\omega}\big)^j$$

La serie geométrica da:

$$z=\frac{e^{-3\beta\hbar\omega/2}}{1-e^{-2\beta\hbar\omega}}$$

**Energía libre.** Con $f=-k_BT\ln z$:

$$f=\frac32\hbar\omega+k_BT\ln\big(1-e^{-2\beta\hbar\omega}\big)$$

(c) **Logaritmo.**

$$\ln z=-\frac32\beta\hbar\omega-\ln\big(1-e^{-2\beta\hbar\omega}\big)$$

**Derivada.**

$$u=-\frac{\partial\ln z}{\partial\beta}=\frac32\hbar\omega+\frac{2\hbar\omega\,e^{-2\beta\hbar\omega}}{1-e^{-2\beta\hbar\omega}}$$

$$u=\frac32\hbar\omega+\frac{2\hbar\omega}{e^{2\beta\hbar\omega}-1}$$

Es un oscilador con niveles separados por $2\hbar\omega$ y energía fundamental $3\hbar\omega/2$.

(d) **Definición.** La probabilidad del estado $n$ es $e^{-\beta\epsilon_n}/z$:

$$u=\langle\epsilon_n\rangle=\frac1z\sum_n\epsilon_n\,e^{-\beta\epsilon_n}$$

**Derivada de $z$.**

$$\frac{\partial z}{\partial\beta}=\frac\partial{\partial\beta}\sum_ne^{-\beta\epsilon_n}=-\sum_n\epsilon_n\,e^{-\beta\epsilon_n}$$

**Al combinar las dos.**

$$u=-\frac1z\frac{\partial z}{\partial\beta}=-\frac{\partial\ln z}{\partial\beta}$$

(e) **Integral en el espacio de fases.** Con una celda de tamaño $h$ y $x\geq0$:

$$\begin{aligned}z_{class}=\frac1h&\int_{-\infty}^\infty e^{-\beta p^2/2m}dp\\&\times\int_0^\infty e^{-\beta m\omega^2x^2/2}dx\end{aligned}$$

**Las dos gaussianas.** La segunda es la mitad de la integral completa:

$$z_{class}=\frac1h\sqrt{\frac{2\pi m}\beta}\cdot\frac12\sqrt{\frac{2\pi}{\beta m\omega^2}}=\frac\pi{h\beta\omega}$$

Con $h=2\pi\hbar$:

$$z_{class}=\frac1{2\beta\hbar\omega}$$

**Energía media.** $\langle\mathcal H\rangle$ también es $-\partial\ln z_{class}/\partial\beta$:

$$u_{class}=\frac\partial{\partial\beta}\ln(2\beta\hbar\omega)=\frac1\beta=k_BT$$

**Comprobación.** Con $\beta\hbar\omega\ll1$, el resultado cuántico de (c) tiende a $2\hbar\omega/2\beta\hbar\omega=k_BT$. La pared no cambia la energía media clásica: quita la mitad de los estados por igual a todas las energías.
