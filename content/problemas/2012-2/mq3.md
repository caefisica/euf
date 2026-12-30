---
title: Conmutadores del momento angular
topics: [momento-angular, formalismo]
---

# pt

Sejam $\vec L$, $\vec R$ e $\vec P$ os operadores do momento angular, da posição e do momento linear, respectivamente.

**Observação:** $\epsilon_{ijk}$ é o tensor completamente antissimétrico, isto é:

$$\epsilon_{ijk}=\begin{cases}0&\text{se houver índices iguais;}\\+1&\text{se }ijk\text{ for }123,231\text{ ou }312;\\-1&\text{nos demais casos.}\end{cases}$$

Se precisar, use a identidade $\sum_{i,j}\epsilon_{ijk}\epsilon_{ijl}=2\delta_{kl}$.

(a) Usando as relações de comutação $[L_i,L_j]=i\hbar\sum_k\epsilon_{ijk}L_k$, mostre que

$$\vec L\times\vec L=i\hbar\vec L$$

(b) Com a definição $\vec L=\vec R\times\vec P$ e usando $[R_i,P_j]=i\hbar\delta_{ij}$, mostre que

$$[L_i,R_j]=i\hbar\sum_k\epsilon_{ijk}R_k$$

(c) Sabendo que os operadores $\vec R$ e $\vec P$ são hermitianos, isto é, $R_i^\dagger=R_i$ e $P_i^\dagger=P_i$, mostre que as componentes do operador do momento angular $\vec L=\vec R\times\vec P$ também são operadores hermitianos.

# es

Sean $\vec L$, $\vec R$ y $\vec P$ los operadores del momento angular, de la posición y del momento lineal, respectivamente.

**Observación:** $\epsilon_{ijk}$ es el tensor completamente antisimétrico, es decir:

$$\epsilon_{ijk}=\begin{cases}0&\text{si hay índices iguales;}\\+1&\text{si }ijk\text{ es }123,231\text{ o }312;\\-1&\text{en los demás casos.}\end{cases}$$

Si lo necesitas, usa la identidad $\sum_{i,j}\epsilon_{ijk}\epsilon_{ijl}=2\delta_{kl}$.

(a) Con las relaciones de conmutación $[L_i,L_j]=i\hbar\sum_k\epsilon_{ijk}L_k$, muestra que

$$\vec L\times\vec L=i\hbar\vec L$$

(b) Con la definición $\vec L=\vec R\times\vec P$ y $[R_i,P_j]=i\hbar\delta_{ij}$, muestra que

$$[L_i,R_j]=i\hbar\sum_k\epsilon_{ijk}R_k$$

(c) Si los operadores $\vec R$ y $\vec P$ son hermíticos, es decir, $R_i^\dagger=R_i$ y $P_i^\dagger=P_i$, muestra que las componentes del operador del momento angular $\vec L=\vec R\times\vec P$ también son operadores hermíticos.

# pistas

(a) Escribe $(\vec L\times\vec L)_k=\sum_{i,j}\epsilon_{ijk}L_iL_j$. Intercambia los nombres de $i$ y $j$ y promedia las dos formas.

(b) Usa $[AB,C]=A[B,C]+[A,C]B$. Las componentes de $\vec R$ conmutan entre sí.

(c) $(AB)^\dagger=B^\dagger A^\dagger$. ¿Conmutan $R_j$ y $P_k$ cuando $j\neq k$?

# resultados

(a) Tu respuesta debe incluir $\sum_{i,j}\epsilon_{ijk}L_iL_j=\frac12\sum_{i,j}\epsilon_{ijk}[L_i,L_j]$ y el uso de la identidad.

(b) Tu respuesta debe incluir $[P_n,R_j]=-i\hbar\delta_{nj}$ y el cambio de signo $\epsilon_{imj}=-\epsilon_{ijm}$.

(c) Tu respuesta debe decir que, en cada componente, los dos factores tienen índices distintos y por eso conmutan.

# solución

(a) **Componente $k$.** El orden de los factores importa:

$$(\vec L\times\vec L)_k=\sum_{i,j}\epsilon_{ijk}L_iL_j$$

**Intercambio de nombres.** Al cambiar $i\leftrightarrow j$, $\epsilon_{jik}=-\epsilon_{ijk}$:

$$(\vec L\times\vec L)_k=-\sum_{i,j}\epsilon_{ijk}L_jL_i$$

**Promedio de las dos formas.**

$$(\vec L\times\vec L)_k=\frac12\sum_{i,j}\epsilon_{ijk}[L_i,L_j]$$

**Conmutador e identidad.**

$$(\vec L\times\vec L)_k=\frac{i\hbar}2\sum_l\bigg(\sum_{i,j}\epsilon_{ijk}\epsilon_{ijl}\bigg)L_l$$

$$(\vec L\times\vec L)_k=\frac{i\hbar}2\sum_l2\delta_{kl}L_l=i\hbar L_k$$

Vale para $k=1,2,3$, así que $\vec L\times\vec L=i\hbar\vec L$.

(b) **Definición.**

$$L_i=\sum_{m,n}\epsilon_{imn}R_mP_n$$

**Conmutador.** $R_m$ conmuta con $R_j$, y $[P_n,R_j]=-i\hbar\delta_{nj}$:

$$[L_i,R_j]=\sum_{m,n}\epsilon_{imn}R_m[P_n,R_j]$$

$$[L_i,R_j]=-i\hbar\sum_m\epsilon_{imj}R_m$$

**Signo.** Con $\epsilon_{imj}=-\epsilon_{ijm}$ y $m\to k$:

$$[L_i,R_j]=i\hbar\sum_k\epsilon_{ijk}R_k$$

(c) **Adjunto.** Invierte el orden de los factores, y $\epsilon_{ijk}$ es real:

$$L_i^\dagger=\sum_{j,k}\epsilon_{ijk}(R_jP_k)^\dagger=\sum_{j,k}\epsilon_{ijk}P_kR_j$$

**Reordenar.** Con $P_kR_j=R_jP_k-i\hbar\delta_{jk}$:

$$L_i^\dagger=\sum_{j,k}\epsilon_{ijk}R_jP_k-i\hbar\sum_j\epsilon_{ijj}$$

El último término es nulo, porque $\epsilon_{ijj}$ tiene índices iguales:

$$L_i^\dagger=\sum_{j,k}\epsilon_{ijk}R_jP_k=L_i$$

Por ejemplo, $L_x=YP_z-ZP_y$ solo multiplica operadores que conmutan.
