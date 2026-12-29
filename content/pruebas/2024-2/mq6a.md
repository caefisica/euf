---
title: Normalización y energía en una caja centrada en el origen
topics: [potenciales-1d]
paper: true
---
# pt
Uma partícula de massa $m$ move-se em uma dimensão sob a ação de um potencial $V(x)$. Esse potencial é do tipo caixa, sendo zero no intervalo $-a/2\le x\le a/2$ e infinito fora dele. A função de onda dessa partícula é

$$\psi(x,t)=\begin{cases}N\sin\left(\frac{2\pi x}{a}\right)\ee^{-iEt/\hbar},&-a/2\le x\le a/2,\\0,&|x|>a/2.\end{cases}$$

Aqui, $x$ é a posição da partícula, $E$ é a energia da partícula, $t$ é o tempo e $N$ é uma constante de normalização da função de onda. Quais são os valores de $N$ e $E$?

- [x] $N=\sqrt{2/a}$ e $E=2\hbar^2\pi^2/ma^2$.
- [ ] $N=2/a$ e $E=2\hbar^2\pi^2/ma^2$.
- [ ] $N=\sqrt{2/a}$ e $E=\hbar^2\pi^2/ma^2$.
- [ ] $N=2/\sqrt a$ e $E=\hbar^2\pi^2/ma^2$.
- [ ] $N=\sqrt{2/a}$ e $E=\hbar^2\pi^2/2ma^2$.

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de un potencial $V(x)$. Ese potencial es de tipo caja: vale cero en el intervalo $-a/2\le x\le a/2$ e infinito fuera de él. La función de onda de la partícula es

$$\psi(x,t)=\begin{cases}N\sin\left(\frac{2\pi x}{a}\right)\ee^{-iEt/\hbar},&-a/2\le x\le a/2,\\0,&|x|>a/2.\end{cases}$$

Aquí, $x$ es la posición de la partícula, $E$ es su energía, $t$ es el tiempo y $N$ es una constante de normalización de la función de onda. ¿Cuáles son los valores de $N$ y $E$?

- [x] $N=\sqrt{2/a}$ y $E=2\hbar^2\pi^2/ma^2$.
- [ ] $N=2/a$ y $E=2\hbar^2\pi^2/ma^2$.
- [ ] $N=\sqrt{2/a}$ y $E=\hbar^2\pi^2/ma^2$.
- [ ] $N=2/\sqrt a$ y $E=\hbar^2\pi^2/ma^2$.
- [ ] $N=\sqrt{2/a}$ y $E=\hbar^2\pi^2/2ma^2$.

# pistas
1. $N$ sale de pedir que $\int|\psi|^2\dd x=1$ en la caja.
2. El promedio de un seno o un coseno al cuadrado sobre medias ondas completas es $1/2$.
3. Dentro de la caja, $E=\hbar^2k^2/2m$. Lee $k$ en la función de onda.

# errores

1. Olvida la raíz: $2/a$ es $N^2$. Además, $\psi$ tiene que llevar unidades de $1/\sqrt{\text{longitud}}$.
2. No eleva al cuadrado el 2 de $k=2\pi/a$. Con $k^2=4\pi^2/a^2$, la energía sale el doble.
3. Con ese $N$ la probabilidad total sería 2, porque la integral de $\sin^2$ en la caja vale $a/2$. La energía también es la mitad de la correcta.
4. Es la energía del nivel fundamental. Esta función tiene un nodo en el centro, así que es el segundo nivel, con cuatro veces esa energía.

# solución
**Normalización.** La probabilidad total debe ser 1. El factor temporal tiene módulo 1 y no cuenta. Para el seno usamos

$$\sen^2\left(\frac{2\pi x}{a}\right)=\frac12\left[1-\cos\left(\frac{4\pi x}{a}\right)\right]$$

Ese coseno da dos vueltas completas en la caja y su integral es cero. Queda $\frac12$ por el ancho $a$:

$$\int_{-a/2}^{a/2}N^2\sen^2\left(\frac{2\pi x}{a}\right)\dd x=N^2\,\frac a2=1$$

$$N=\sqrt{\frac2a}$$

**Energía.** Dentro de la caja $V=0$ y solo hay energía cinética, $-\frac{\hbar^2}{2m}\psi''=E\psi$. Derivar el seno dos veces da $\psi''=-k^2\psi$, con $k=\frac{2\pi}{a}$:

$$E=\frac{\hbar^2k^2}{2m}=\frac{4\pi^2\hbar^2}{2ma^2}=\frac{2\hbar^2\pi^2}{ma^2}$$

**Comprobación.** La función se anula en $x=\pm a/2$, como pide la pared infinita, y tiene un nodo en el centro. Es el segundo nivel. Con $E_n=n^2\pi^2\hbar^2/2ma^2$ y $n=2$ sale la misma energía.

**Error común.** Usar la energía del nivel fundamental, $\hbar^2\pi^2/2ma^2$. Otro tropiezo es olvidar la raíz y dar $N=2/a$, que es $N^2$.
