---
title: Entropía cuando T y p dependen de U/V
topics: [entropia]
paper: true
---
# pt
Um certo sistema termodinâmico é descrito pelas equações de estado

$$T=\frac1A\left(\frac UV\right)^{1/4}\qquad\text{e}\qquad p=\frac{AT}{3}\left(\frac UV\right)^{3/4},$$

onde $T$, $p$, $U$, $V$ e $N$ denotam, respectivamente, a temperatura, a pressão, a energia interna, o volume e o número de moles, e $A$ é uma constante positiva. A função entropia $S(U,V,N)$ desse sistema é dada por

- [x] $S(U,V,N)=(4/3)A(U^3V)^{1/4}$.
- [ ] $S(U,V,N)=4A\left(U^2N/V\right)^{1/2}$.
- [ ] $S(U,V,N)=A(U^2V)^{1/3}$.
- [ ] $S(U,V,N)=A\left(UN/V\right)$.
- [ ] $S(U,V,N)=(2/3)A(U^3VN)^{1/5}$.

# es
Cierto sistema termodinámico se describe con las ecuaciones de estado

$$T=\frac1A\left(\frac UV\right)^{1/4}\qquad\text{y}\qquad p=\frac{AT}{3}\left(\frac UV\right)^{3/4},$$

donde $T$, $p$, $U$, $V$ y $N$ son, respectivamente, la temperatura, la presión, la energía interna, el volumen y el número de moles, y $A$ es una constante positiva. La función entropía $S(U,V,N)$ de este sistema es

# pistas
1. Escribe $\dd S$ a partir de $\dd U=T\,\dd S-p\,\dd V$, con $N$ constante.
2. De ahí salen $\dfrac{\partial S}{\partial U}=\dfrac1T$ y $\dfrac{\partial S}{\partial V}=\dfrac pT$.
3. Integra $1/T$ respecto de $U$. Luego deriva respecto de $V$ para ver si cumple la otra ecuación.

# solución
Con $N$ constante, $\dd S=\dfrac1T\,\dd U+\dfrac pT\,\dd V$. La primera ecuación de estado da

$$\frac{\partial S}{\partial U}=\frac1T=A\,V^{1/4}\,U^{-1/4}$$

Integramos en $U$:

$$S=\frac43A\,U^{3/4}\,V^{1/4}+f(V,N)$$

La segunda ecuación de estado pide

$$\frac{\partial S}{\partial V}=\frac pT=\frac A3\,U^{3/4}\,V^{-3/4}$$

El primer término de $S$ ya da justo eso, así que $f$ no depende de $V$. Las ecuaciones dadas no fijan lo que quede de $f$. Se toma cero, para que $S=0$ cuando $T=0$:

$$S(U,V,N)=\frac43A\,(U^3V)^{1/4}$$

**Comprobación.** Al juntar las dos ecuaciones de estado, $p=\dfrac{U}{3V}$ y $U=A^4VT^4$. Son las de un gas de fotones, y su entropía es $S=\dfrac{4U}{3T}$, que coincide con el resultado.

**Atajo.** $1/T$ va como $U^{-1/4}$, así que $S$ va como $U^{3/4}$. Solo una alternativa tiene esa potencia.
