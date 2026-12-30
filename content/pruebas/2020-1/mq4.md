---
title: Paquete gaussiano de una partícula libre
topics: [formalismo, evolucion]
paper: true
---
# pt
Suponha que a função de onda de uma partícula livre de massa $m$ no instante $t=0$ seja dada por

$$\psi(x)=\left(\frac{1}{\pi\Delta^2}\right)^{1/4}e^{ip_0x/\hbar}e^{-(x-a)^2/(2\Delta^2)},$$

onde $a$ e $p_0$ são constantes físicas reais, e $i=\sqrt{-1}$.

Indique a afirmação correta:

- [x] O valor médio do momento linear da partícula em $t=0$ é $\langle p\rangle=p_0$, com incerteza $\hbar/(\Delta\sqrt2)$.
- [ ] O valor médio da posição da partícula em $t=0$ é $\langle x\rangle=0$, com incerteza $\Delta/\sqrt2$.
- [ ] A função de onda da partícula no instante $t$ é dada por $\Psi(x,t)=e^{-iEt/\hbar}\psi(x)$, onde $E=p_0^2/2m$.
- [ ] A probabilidade de se encontrar a partícula entre as posições $x$ e $x+dx$ em $t=0$ é dada por $\left(\dfrac{e^{ip_0x/\hbar}e^{-(x-a)^2/(2\Delta^2)}}{(\pi\Delta^2)^{1/4}}\right)^2dx$.
- [ ] O princípio da incerteza de Heisenberg não é satisfeito neste caso pois a partícula é livre.

# es
Supón que la función de onda de una partícula libre de masa $m$ en el instante $t=0$ es

$$\psi(x)=\left(\frac{1}{\pi\Delta^2}\right)^{1/4}e^{ip_0x/\hbar}e^{-(x-a)^2/(2\Delta^2)},$$

donde $a$ y $p_0$ son constantes físicas reales, e $i=\sqrt{-1}$.

Indica la afirmación correcta:

- [x] El valor medio del momento lineal de la partícula en $t=0$ es $\langle p\rangle=p_0$, con incertidumbre $\hbar/(\Delta\sqrt2)$.
- [ ] El valor medio de la posición de la partícula en $t=0$ es $\langle x\rangle=0$, con incertidumbre $\Delta/\sqrt2$.
- [ ] La función de onda de la partícula en el instante $t$ es $\Psi(x,t)=e^{-iEt/\hbar}\psi(x)$, donde $E=p_0^2/2m$.
- [ ] La probabilidad de encontrar la partícula entre las posiciones $x$ y $x+dx$ en $t=0$ es $\left(\dfrac{e^{ip_0x/\hbar}e^{-(x-a)^2/(2\Delta^2)}}{(\pi\Delta^2)^{1/4}}\right)^2dx$.
- [ ] El principio de incertidumbre de Heisenberg no se cumple en este caso porque la partícula es libre.

# pistas
1. Calcula $|\psi|^2$. ¿Dónde está centrada esa gaussiana y cuál es su ancho?
2. El factor $e^{ip_0x/\hbar}$ no cambia $|\psi|^2$, pero sí dice cuál es el momento medio.
3. Un paquete gaussiano como este tiene la incertidumbre mínima: $\sigma_x\sigma_p=\hbar/2$.

# errores

1. La incertidumbre es correcta, pero la gaussiana está centrada en $a$. El valor medio de la posición es $a$, no cero.
2. Eso solo vale para un estado con energía definida. Este paquete mezcla muchos momentos, y cada uno evoluciona con su propia energía.
3. Falta el módulo: la probabilidad es $|\psi|^2\,\dd x$. Sin él queda $e^{2ip_0x/\hbar}$, y una probabilidad no puede ser compleja.
4. El principio vale para cualquier estado. Aquí $\sigma_x\sigma_p=\frac\hbar2$, justo el mínimo permitido.

# solución
**Paso 1: la posición.** La densidad de probabilidad es $|\psi|^2=\psi^*\psi$. El factor $e^{ip_0x/\hbar}$ tiene módulo uno y desaparece. El exponente real se duplica:

$$|\psi|^2=\frac{1}{\sqrt\pi\,\Delta}e^{-(x-a)^2/\Delta^2}$$

La gaussiana normal de media $\mu$ y desviación $\sigma_x$ es proporcional a $e^{-(x-\mu)^2/(2\sigma_x^2)}$. Al comparar, $\mu=a$ y $2\sigma_x^2=\Delta^2$:

$$\langle x\rangle=a,\qquad\sigma_x=\frac{\Delta}{\sqrt2}$$

**Paso 2: el momento medio.** Aplicamos $\hat p=-i\hbar\,\dfrac{\dd}{\dd x}$. La derivada del exponente $\dfrac{ip_0x}{\hbar}-\dfrac{(x-a)^2}{2\Delta^2}$ es $\dfrac{ip_0}{\hbar}-\dfrac{x-a}{\Delta^2}$, así que

$$\hat p\,\psi=-i\hbar\left[\frac{ip_0}{\hbar}-\frac{x-a}{\Delta^2}\right]\psi$$

$$\hat p\,\psi=\left[p_0+\frac{i\hbar(x-a)}{\Delta^2}\right]\psi$$

Multiplicamos por $\psi^*$ e integramos:

$$\langle p\rangle=p_0+\frac{i\hbar}{\Delta^2}\langle x-a\rangle=p_0$$

porque $\langle x-a\rangle=\langle x\rangle-a=0$.

**Paso 3: la incertidumbre del momento.** El operador $\hat p-p_0$ es hermítico, así que $\sigma_p^2=\langle(\hat p-p_0)^2\rangle$ es la integral de $|(\hat p-p_0)\psi|^2$. Del paso anterior,

$$(\hat p-p_0)\,\psi=\frac{i\hbar(x-a)}{\Delta^2}\,\psi$$

$$\sigma_p^2=\frac{\hbar^2}{\Delta^4}\left\langle(x-a)^2\right\rangle=\frac{\hbar^2}{\Delta^4}\cdot\frac{\Delta^2}{2}=\frac{\hbar^2}{2\Delta^2}$$

Aquí usamos $\langle(x-a)^2\rangle=\sigma_x^2=\Delta^2/2$. Entonces

$$\sigma_p=\frac{\hbar}{\Delta\sqrt2}$$

La afirmación sobre el momento es la correcta.

**Paso 4: por qué fallan las otras.**

- *La posición media es cero.* Es $a$. La incertidumbre sí está bien.
- *$\Psi(x,t)=e^{-iEt/\hbar}\psi(x)$.* Eso vale para un estado de energía definida. Este paquete mezcla muchos momentos, cada uno con su energía $p^2/2m$. El paquete se mueve y se ensancha.
- *La probabilidad con $\psi^2$.* Se usa $|\psi|^2$. El cuadrado simple deja un factor complejo $e^{2ip_0x/\hbar}$, y una probabilidad debe ser real.
- *El principio de incertidumbre no se cumple.* Vale para cualquier estado, también el de una partícula libre.

**Comprobación.** El producto es

$$\sigma_x\sigma_p=\frac{\Delta}{\sqrt2}\cdot\frac{\hbar}{\Delta\sqrt2}=\frac\hbar2$$

Es justo el mínimo que permite el principio de incertidumbre, como en todo paquete gaussiano con esta forma.

**Error común.** Leer $\Delta$ como la desviación de la posición. El exponente de $\psi$ lleva $2\Delta^2$, pero el de $|\psi|^2$ lleva $\Delta^2$.
