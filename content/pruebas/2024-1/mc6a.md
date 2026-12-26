---
title: Un resorte entre un plano y una carga del mismo signo
topics: [oscilaciones]
paper: false
---
# pt
Uma partícula puntiforme de massa $m$ e carga $q$ está acoplada a um plano delgado infinito por uma mola ideal (isolante) de massa desprezível, comprimento $L$ e constante elástica $k$. O plano é dielétrico e tem carga superficial $\sigma$ homogênea, de **mesmo sinal** que $q$. A partícula pode oscilar livremente na coordenada normal ao plano, como ilustrado na figura abaixo. Desconsiderando efeitos da gravidade e perdas de energia por radiação, determine (i) a deformação $\Delta L$ da mola no equilíbrio e (ii) a frequência angular $\omega$ de oscilação da partícula. Utilize o SI, em que o campo elétrico de um plano infinito é $\vec E=\frac12(\sigma/\epsilon_0)\hat n$, sendo $\hat n$ o vetor normal ao plano. Considere a deformação da mola como positiva (negativa) quando a mola está estendida (comprimida).

![Um plano vertical com carga σ, preso por uma mola horizontal de constante k a uma partícula de carga q e massa m. A partícula oscila na direção perpendicular ao plano.](mc6a-plano.svg)

- [x] (i) $\Delta L=\dfrac{|q\sigma|}{2k\epsilon_0}$ e (ii) $\omega=\sqrt{\dfrac km}$
- [ ] (i) $\Delta L=-\dfrac{|q\sigma|}{2k\epsilon_0}$ e (ii) $\omega=\sqrt{\dfrac km}$
- [ ] (i) $\Delta L=\dfrac{|q\sigma|}{2k\epsilon_0}$ e (ii) $\omega=\sqrt{\dfrac km+\dfrac{|q\sigma|}{2k\epsilon_0}}$
- [ ] (i) $\Delta L=-\dfrac{|q\sigma|}{2k\epsilon_0}$ e (ii) $\omega=\sqrt{\dfrac km+\dfrac{|q\sigma|}{2k\epsilon_0}}$
- [ ] (i) $\Delta L=\dfrac{|q\sigma|}{k\epsilon_0}$ e (ii) $\omega=\sqrt{\dfrac km-\dfrac{|q\sigma|}{k\epsilon_0}}$

# es
Una partícula puntual de masa $m$ y carga $q$ está unida a un plano delgado infinito por un resorte ideal (aislante) de masa despreciable, longitud $L$ y constante elástica $k$. El plano es dieléctrico y tiene una carga superficial homogénea $\sigma$, de **igual signo** que $q$. La partícula puede oscilar libremente en la coordenada normal al plano, como muestra la figura. Sin considerar la gravedad ni las pérdidas de energía por radiación, determina (i) la deformación $\Delta L$ del resorte en el equilibrio y (ii) la frecuencia angular $\omega$ de oscilación de la partícula. Usa el SI, en el que el campo eléctrico de un plano infinito es $\vec E=\frac12(\sigma/\epsilon_0)\hat n$, donde $\hat n$ es el vector normal al plano. Considera positiva (negativa) la deformación del resorte cuando está estirado (comprimido).

![Un plano vertical con carga σ, unido por un resorte horizontal de constante k a una partícula de carga q y masa m. La partícula oscila en la dirección perpendicular al plano.](mc6a-plano.svg)

- [x] (i) $\Delta L=\dfrac{|q\sigma|}{2k\epsilon_0}$ y (ii) $\omega=\sqrt{\dfrac km}$
- [ ] (i) $\Delta L=-\dfrac{|q\sigma|}{2k\epsilon_0}$ y (ii) $\omega=\sqrt{\dfrac km}$
- [ ] (i) $\Delta L=\dfrac{|q\sigma|}{2k\epsilon_0}$ y (ii) $\omega=\sqrt{\dfrac km+\dfrac{|q\sigma|}{2k\epsilon_0}}$
- [ ] (i) $\Delta L=-\dfrac{|q\sigma|}{2k\epsilon_0}$ y (ii) $\omega=\sqrt{\dfrac km+\dfrac{|q\sigma|}{2k\epsilon_0}}$
- [ ] (i) $\Delta L=\dfrac{|q\sigma|}{k\epsilon_0}$ y (ii) $\omega=\sqrt{\dfrac km-\dfrac{|q\sigma|}{k\epsilon_0}}$

# pistas
1. El campo de un plano infinito es uniforme. ¿Cambia la fuerza eléctrica sobre la partícula cuando esta se mueve?
2. Una fuerza constante corre el punto de equilibrio. Piensa en una masa que cuelga de un resorte.
3. Mira los signos de las cargas para saber si el resorte termina estirado o comprimido. Después iguala fuerzas.

# solución
Las cargas tienen el mismo signo: el plano repele a la partícula, con una fuerza de módulo constante:

$$F_e=\frac{|q\sigma|}{2\epsilon_0}$$

**Deformación.** Sea $x$ la deformación, positiva al alejarse del plano. La ecuación de movimiento es

$$m\ddot x=-kx+\frac{|q\sigma|}{2\epsilon_0}$$

En el equilibrio, $\ddot x=0$ y

$$\Delta L=\frac{|q\sigma|}{2k\epsilon_0}$$

El resorte queda estirado, así que la deformación es positiva.

**Frecuencia.** Con $u=x-\Delta L$, el término constante desaparece:

$$m\ddot u=-ku\quad\Rightarrow\quad\omega=\sqrt{\frac km}$$

Una fuerza uniforme mueve el equilibrio, pero no cambia la frecuencia.

**Comprobación.** $|q\sigma|/\epsilon_0$ es una fuerza, y dividida entre $k$ da una longitud. Por eso no se puede sumar a $k/m$, que es una frecuencia al cuadrado: las opciones con esa suma o resta fallan por unidades.

**Error común.** Equivocar el signo de $\Delta L$. La repulsión aleja la partícula del plano, y eso estira el resorte.
