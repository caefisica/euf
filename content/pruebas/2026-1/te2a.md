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

# errores
1. Es proporcional a $U$, y entonces $T$ no dependería de $U$. Además disminuye al crecer $V$, lo que daría una presión negativa.
2. No depende de $N$, pero las ecuaciones de estado sí. Además, da $1/T\propto U^{-1/2}$ y debe salir $U^{-2/3}$.
3. Es proporcional a $U$, y entonces $T$ no dependería de $U$. Además disminuye al crecer $V$, lo que daría una presión negativa.
4. Va como $U^{1/2}$, así que da $1/T\propto U^{-1/2}$. La ecuación de estado pide $U^{-2/3}$.

# solución
Las ecuaciones de estado dan las derivadas de la entropía. Se integra una y se usa la otra para fijar lo que falta.

**Derivadas de $S$.** La primera ley con $N$ constante es $\dd U=T\dd S-p\dd V$. Se despeja $\dd S$:

$$\dd S=\frac1T\dd U+\frac pT\dd V$$

Entonces $\partial S/\partial U=1/T$ con $V$ y $N$ fijos, y $\partial S/\partial V=p/T$ con $U$ y $N$ fijos.

**Primera ecuación.** Se invierte la expresión de $T$:

$$\frac{\partial S}{\partial U}=\frac1T=A\left(\frac{VN}{U^2}\right)^{1/3}=A\,(VN)^{1/3}\,U^{-2/3}$$

**Integral en $U$.** Con $V$ y $N$ fijos, y como $\int U^{-2/3}\dd U=3U^{1/3}$,

$$S=3A\,(UVN)^{1/3}+f(V,N)$$

La función $f$ es la «constante» de integración: puede depender de lo que se dejó fijo.

**Segunda ecuación.** Se divide $p$ entre $T$:

$$\frac{\partial S}{\partial V}=\frac pT=A\,(UN)^{1/3}\,V^{-2/3}$$

Al derivar en $V$ la $S$ hallada, con $\frac{\dd}{\dd V}V^{1/3}=\frac13V^{-2/3}$, sale

$$\frac{\partial S}{\partial V}=A\,(UN)^{1/3}\,V^{-2/3}+\frac{\partial f}{\partial V}$$

Las dos expresiones coinciden solo si $\partial f/\partial V=0$.

**Lo que queda de $f$.** Las ecuaciones dadas no fijan lo que quede de $f$. Se toma cero, para que $S=0$ cuando $T=0$:

$$S(U,V,N)=3A\,(UVN)^{1/3}$$

**Comprobación.** Si $U$, $V$ y $N$ se duplican, $S$ se multiplica por $(2^3)^{1/3}=2$. La entropía es extensiva, como debe ser.

**Atajo.** $1/T$ va como $U^{-2/3}$, así que $S$ va como $U^{1/3}$. Solo una alternativa tiene esa potencia.
