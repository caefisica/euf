---
title: Entropía a partir de dos ecuaciones de estado
topics: [entropia]
paper: true
---
# pt
Um certo sistema termodinâmico é descrito pelas equações de estado

$$T=\frac1A\left(\frac{U^2}{VN}\right)^{1/3}\qquad\text{e}\qquad p=AT\left(\frac{UN}{V^2}\right)^{1/3},$$

onde $T$, $p$, $U$, $V$ e $N$ denotam, respectivamente, a temperatura, a pressão, a energia interna, o volume e o número de moles, e $A$ é uma constante positiva. A função entropia $S(U,V,N)$ desse sistema é dada por

- [x] $S(U,V,N)=3A(UVN)^{1/3}$.
- [ ] $S(U,V,N)=3A\left(U^2N/V\right)^{1/2}$.
- [ ] $S(U,V,N)=2A(UV)^{1/2}$.
- [ ] $S(U,V,N)=3A\left(UN/V\right)$.
- [ ] $S(U,V,N)=3A(U^2VN)^{1/4}$.

# es
Cierto sistema termodinámico se describe con las ecuaciones de estado

$$T=\frac1A\left(\frac{U^2}{VN}\right)^{1/3}\qquad\text{y}\qquad p=AT\left(\frac{UN}{V^2}\right)^{1/3},$$

donde $T$, $p$, $U$, $V$ y $N$ son, respectivamente, la temperatura, la presión, la energía interna, el volumen y el número de moles, y $A$ es una constante positiva. La función entropía $S(U,V,N)$ de este sistema es

# pistas
1. Escribe $\dd S$ a partir de $\dd U=T\,\dd S-p\,\dd V$, con $N$ constante.
2. De ahí salen $\dfrac{\partial S}{\partial U}=\dfrac1T$ y $\dfrac{\partial S}{\partial V}=\dfrac pT$.
3. Integra $1/T$ respecto de $U$. Luego deriva respecto de $V$ para ver si cumple la otra ecuación.

# solución
Con $N$ constante, $\dd S=\dfrac1T\,\dd U+\dfrac pT\,\dd V$. La primera ecuación de estado da

$$\frac{\partial S}{\partial U}=\frac1T=A\,(VN)^{1/3}\,U^{-2/3}$$

Integramos en $U$:

$$S=3A\,(UVN)^{1/3}+f(V,N)$$

La segunda ecuación de estado pide

$$\frac{\partial S}{\partial V}=\frac pT=A\,(UN)^{1/3}\,V^{-2/3}$$

El primer término de $S$ ya da justo eso, así que $f$ no depende de $V$. Las ecuaciones dadas no fijan lo que quede de $f$. Se toma cero, para que $S=0$ cuando $T=0$:

$$S(U,V,N)=3A\,(UVN)^{1/3}$$

**Comprobación.** Si $U$, $V$ y $N$ se duplican, $S$ se multiplica por $(2^3)^{1/3}=2$. La entropía es extensiva, como debe ser.

**Atajo.** $1/T$ va como $U^{-2/3}$, así que $S$ va como $U^{1/3}$. Solo una alternativa tiene esa potencia.
