---
title: Multiplicar una función de onda por una fase que depende de x, otra versión
topics: [formalismo]
paper: true
---
# pt
Seja $\psi(x)$ uma função de onda normalizada que descreve, em um dado instante, o estado de uma partícula em movimento unidimensional, cujos valores médios de posição e de momentum linear são $\langle\hat x\rangle_\psi=x_0$ e $\langle\hat p\rangle_\psi=p_0$, respectivamente. Considere que uma nova função de onda seja definida como

$$\Phi(x)=e^{ikx}\psi(x),$$

onde $k$ é uma constante real. Analise as seguintes afirmações e assinale abaixo a alternativa correta.

I. O valor médio da posição calculado usando a nova função de onda $\Phi(x)$ é $\langle\hat x\rangle_\Phi=x_0+k$.
II. O valor médio do momentum linear calculado usando a nova função de onda $\Phi(x)$ é $\langle\hat p\rangle_\Phi=\hbar k$.
III. As funções de onda $\psi(x)$ e $\Phi(x)$ representam o mesmo estado físico, pois diferem apenas por uma fase global. Portanto, fornecem os mesmos valores médios de posição e de momentum da partícula.

- [x] Nenhuma das afirmações está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] As afirmações I e II estão corretas.

# es
Sea $\psi(x)$ una función de onda normalizada que describe, en cierto instante, el estado de una partícula en movimiento unidimensional, con valores medios de la posición y del momento lineal $\langle\hat x\rangle_\psi=x_0$ y $\langle\hat p\rangle_\psi=p_0$. Se define una nueva función de onda

$$\Phi(x)=e^{ikx}\psi(x),$$

donde $k$ es una constante real. Analiza las siguientes afirmaciones y marca la alternativa correcta.

I. El valor medio de la posición calculado con la nueva función de onda $\Phi(x)$ es $\langle\hat x\rangle_\Phi=x_0+k$.
II. El valor medio del momento lineal calculado con la nueva función de onda $\Phi(x)$ es $\langle\hat p\rangle_\Phi=\hbar k$.
III. Las funciones de onda $\psi(x)$ y $\Phi(x)$ representan el mismo estado físico, porque solo difieren en una fase global. Por lo tanto, dan los mismos valores medios de la posición y del momento lineal de la partícula.

- [x] Ninguna de las afirmaciones es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Las afirmaciones I y II son correctas.

# pistas
1. ¿Cuánto vale $\lvert\Phi(x)\rvert^2$? De ahí sale el valor medio de la posición.
2. Para el momento lineal hay que derivar $e^{ikx}\psi(x)$: es un producto y salen dos términos.
3. Una fase es global solo si no depende de $x$.

# errores

1. La I es falsa: el factor $e^{ikx}$ tiene módulo $1$ y no cambia la densidad de probabilidad. La posición media sigue siendo $x_0$.
2. La II es falsa: olvida el momento lineal que ya tenía la partícula. El valor medio es $p_0+\hbar k$.
3. La III es falsa: la fase $kx$ depende de $x$, así que no es global. El momento lineal medio sí cambia.
4. Las dos son falsas. La posición media sigue siendo $x_0$, y el momento lineal medio es $p_0+\hbar k$, no $\hbar k$.

# solución
Se calculan los dos valores medios con $\Phi$ y se comparan con las afirmaciones.

**Posición.** Como $k$ es real, $\lvert e^{ikx}\rvert=1$, y

$$\lvert\Phi(x)\rvert^2=\lvert e^{ikx}\rvert^2\lvert\psi(x)\rvert^2=\lvert\psi(x)\rvert^2$$

La densidad de probabilidad no cambia. Por eso $\Phi$ también está normalizada y

$$\langle\hat x\rangle_\Phi=\int x\,\lvert\Phi\rvert^2\,\dd x=\int x\,\lvert\psi\rvert^2\,\dd x=x_0$$

La afirmación I es falsa.

**Momento lineal.** El operador es $\hat p=-i\hbar\frac{\dd}{\dd x}$. Se aplica a $\Phi$ con la regla del producto:

$$\hat p\,\Phi=-i\hbar\left(ik\,e^{ikx}\psi+e^{ikx}\frac{\dd\psi}{\dd x}\right)$$

$$\hat p\,\Phi=e^{ikx}\left(\hbar k\,\psi+\hat p\,\psi\right)$$

Se multiplica por $\Phi^*=e^{-ikx}\psi^*$ y se integra. Las dos exponenciales se cancelan:

$$\langle\hat p\rangle_\Phi=\hbar k\int\lvert\psi\rvert^2\,\dd x+\int\psi^*\hat p\,\psi\,\dd x$$

La primera integral vale 1, porque $\psi$ está normalizada. La segunda es $p_0$:

$$\langle\hat p\rangle_\Phi=p_0+\hbar k$$

A la afirmación II le falta $p_0$: solo valdría si $\psi$ tuviera momento lineal medio nulo, y el enunciado no lo dice. Es falsa.

**La fase.** Una fase global es un factor $e^{i\alpha}$ con $\alpha$ constante, igual en todos los puntos. Aquí el factor $e^{ikx}$ cambia de un punto a otro. No es una fase global, y ya se vio que el momento lineal medio cambia. La afirmación III es falsa.

**Comprobación.** Con una onda plana, $\psi\propto e^{ip_0x/\hbar}$, sale $\Phi\propto e^{i(p_0+\hbar k)x/\hbar}$, otra onda plana con momento lineal $p_0+\hbar k$.

**Error común.** Creer que cualquier factor de módulo 1 se puede ignorar. No cambia dónde está la partícula, pero si depende de $x$ sí cambia cómo se mueve.
