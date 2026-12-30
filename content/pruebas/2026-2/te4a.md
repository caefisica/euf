---
title: Qué función puede ser la entropía de un sistema
topics: [entropia, potenciales]
paper: true
---
# pt
De acordo com a Termodinâmica, a função entropia $S(U,V,N)$ descrevendo um sistema qualquer deve satisfazer as seguintes propriedades:

a. Extensividade: $S(\lambda U,\lambda V,\lambda N)=\lambda S(U,V,N)$ para $\lambda>0$.

b. Temperatura positiva: $\left(\dfrac{\partial S}{\partial U}\right)_{V,N}=\dfrac1T>0$.

c. Estabilidade (concavidade): $\left(\dfrac{\partial^2S}{\partial U^2}\right)_{V,N}<0$ (garante $C_v>0$).

Sendo $A>0$ uma constante, assinale a alternativa termodinamicamente consistente para $U,V,N>0$:

- [x] $S(U,V,N)=A(UVN)^{1/3}$
- [ ] $S(U,V,N)=A\,\dfrac{U^2V}{N^2}$
- [ ] $S(U,V,N)=A\left(\dfrac{N^3}{UV}\right)$
- [ ] $S(U,V,N)=A\left(\dfrac{N^3V}{U}\right)^{1/2}$
- [ ] $S(U,V,N)=A\left(\dfrac{UV^2}{N}\right)^{1/3}$

# es
Según la Termodinámica, la función entropía $S(U,V,N)$ de un sistema cualquiera debe cumplir las siguientes propiedades:

a. Extensividad: $S(\lambda U,\lambda V,\lambda N)=\lambda S(U,V,N)$ para $\lambda>0$.

b. Temperatura positiva: $\left(\dfrac{\partial S}{\partial U}\right)_{V,N}=\dfrac1T>0$.

c. Estabilidad (concavidad): $\left(\dfrac{\partial^2S}{\partial U^2}\right)_{V,N}<0$ (garantiza $C_v>0$).

Si $A>0$ es una constante, marca la alternativa termodinámicamente consistente para $U,V,N>0$:

# pistas
1. Empieza por la extensividad: suma los exponentes de $U$, $V$ y $N$. ¿Cuánto tienen que sumar?
2. Para una potencia $U^n$ con coeficiente positivo, ¿qué signo de $n$ da temperatura positiva?
3. ¿Entre qué valores tiene que estar $n$ para que además la segunda derivada sea negativa?

# errores
1. Es extensiva y tiene temperatura positiva, pero $U^2$ es convexa: la segunda derivada es positiva y la capacidad térmica sería negativa.
2. Es extensiva, pero $S$ baja cuando $U$ sube. La temperatura sería negativa.
3. Los exponentes suman $\frac32$, así que no es extensiva. Además $S$ baja al subir $U$, y la temperatura sería negativa.
4. Cumple las condiciones sobre $U$, pero sus exponentes suman $\frac23$: al duplicar el sistema, la entropía no se duplica.

# solución
Todas las opciones tienen la forma $S=A\,U^nV^pN^q$. Traducimos las tres propiedades a condiciones sobre los exponentes.

**Extensividad.** Al multiplicar $U$, $V$ y $N$ por $\lambda$, $S$ queda multiplicada por $\lambda^{n+p+q}$. Tiene que ser $\lambda^1$:

$$n+p+q=1$$

**Temperatura positiva.**

$$\frac{\partial S}{\partial U}=nA\,U^{n-1}V^pN^q>0\quad\Rightarrow\quad n>0$$

**Concavidad.**

$$\frac{\partial^2S}{\partial U^2}=n(n-1)A\,U^{n-2}V^pN^q<0\quad\Rightarrow\quad 0<n<1$$

**Revisión de las funciones.**

- $(UVN)^{1/3}$: la suma es $\frac13+\frac13+\frac13=1$ y $n=\frac13$. Cumple las tres.
- $U^2V/N^2$: la suma es $2+1-2=1$, pero $n=2$. Falla la concavidad.
- $N^3/(UV)$: la suma es $3-1-1=1$, pero $n=-1$. Falla la temperatura.
- $(N^3V/U)^{1/2}$: la suma es $\frac32+\frac12-\frac12=\frac32$. Falla la extensividad, y también la temperatura.
- $(UV^2/N)^{1/3}$: la suma es $\frac13+\frac23-\frac13=\frac23$. Falla la extensividad.

La única consistente es

$$S=A(UVN)^{1/3}$$

**Comprobación.** De ella sale $1/T=\partial S/\partial U=S/(3U)$, y la energía es $U=ST/3$. Al despejar, $U$ crece como $T^{3/2}$, así que la capacidad térmica es positiva.
