---
title: Operadores de espín 1
topics: [momento-angular, formalismo]
---

# pt

Os operadores de spin de uma partícula de spin-1 (um tripleto) podem ser representados no espaço complexo $\mathcal C^3$ pelas matrizes

$$\hat S_x=\frac\hbar{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix},$$

$$\hat S_y=\frac\hbar{\sqrt2}\begin{pmatrix}0&-i&0\\i&0&-i\\0&i&0\end{pmatrix},$$

$$\hat S_z=\hbar\begin{pmatrix}1&0&0\\0&0&0\\0&0&-1\end{pmatrix}.$$

(a) Mostre que as relações de comutação $[\hat S_x,\hat S_y]=i\hbar\hat S_z$, e permutações cíclicas em $x,y,z$, são satisfeitas.

(b) Se uma medida da componente $z$ do spin é feita, quais são os possíveis resultados? Encontre os respectivos autovetores.

(c) Se o estado da partícula é dado pelo vetor

$$|\phi\rangle=\begin{pmatrix}1\\i\\-2\end{pmatrix},$$

quais são as probabilidades de se obter cada um dos resultados possíveis das medidas do spin ao longo do eixo-$z$?

(d) A partir do resultado do item c), qual é a probabilidade de se encontrar a partícula em qualquer um desses estados?

# es

Los operadores de espín de una partícula de espín 1 (un triplete) pueden representarse en el espacio complejo $\mathcal C^3$ con las matrices

$$\hat S_x=\frac\hbar{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix},$$

$$\hat S_y=\frac\hbar{\sqrt2}\begin{pmatrix}0&-i&0\\i&0&-i\\0&i&0\end{pmatrix},$$

$$\hat S_z=\hbar\begin{pmatrix}1&0&0\\0&0&0\\0&0&-1\end{pmatrix}.$$

(a) Muestra que se cumplen las relaciones de conmutación $[\hat S_x,\hat S_y]=i\hbar\hat S_z$ y sus permutaciones cíclicas en $x,y,z$.

(b) Si se mide la componente $z$ del espín, ¿cuáles son los resultados posibles? Encuentra los vectores propios correspondientes.

(c) Si el estado de la partícula es el vector

$$|\phi\rangle=\begin{pmatrix}1\\i\\-2\end{pmatrix},$$

¿cuáles son las probabilidades de obtener cada uno de los resultados posibles de las medidas del espín a lo largo del eje $z$?

(d) A partir del resultado de (c), ¿cuál es la probabilidad de encontrar la partícula en cualquiera de esos estados?

# pistas

(a) Multiplica las matrices en los dos órdenes y resta. Son tres conmutadores.

(b) $\hat S_z$ ya es diagonal.

(c) $|\phi\rangle$ no está normalizado. Calcula primero $\langle\phi|\phi\rangle$.

(d) Suma las tres probabilidades.

# resultados

(a) Tu respuesta debe incluir los tres conmutadores: $[\hat S_x,\hat S_y]=i\hbar\hat S_z$, $[\hat S_y,\hat S_z]=i\hbar\hat S_x$ y $[\hat S_z,\hat S_x]=i\hbar\hat S_y$.

(b) $\hbar$, $0$ y $-\hbar$, con vectores propios:

$$\begin{pmatrix}1\\0\\0\end{pmatrix},\ \begin{pmatrix}0\\1\\0\end{pmatrix},\ \begin{pmatrix}0\\0\\1\end{pmatrix}$$

(c) $P(\hbar)=\dfrac16$, $P(0)=\dfrac16$ y $P(-\hbar)=\dfrac23$

(d) $1$

# solución

(a) **Primer conmutador.** Los dos productos son:

$$\hat S_x\hat S_y=\frac{\hbar^2}2\begin{pmatrix}i&0&-i\\0&0&0\\i&0&-i\end{pmatrix}$$

$$\hat S_y\hat S_x=\frac{\hbar^2}2\begin{pmatrix}-i&0&-i\\0&0&0\\i&0&i\end{pmatrix}$$

$$[\hat S_x,\hat S_y]=\frac{\hbar^2}2\begin{pmatrix}2i&0&0\\0&0&0\\0&0&-2i\end{pmatrix}=i\hbar\hat S_z$$

**Segundo conmutador.** Multiplicar por $\hat S_z$ a la derecha multiplica las columnas por $\hbar$, $0$ y $-\hbar$. A la izquierda, las filas:

$$\hat S_y\hat S_z=\frac{\hbar^2}{\sqrt2}\begin{pmatrix}0&0&0\\i&0&i\\0&0&0\end{pmatrix}$$

$$\hat S_z\hat S_y=\frac{\hbar^2}{\sqrt2}\begin{pmatrix}0&-i&0\\0&0&0\\0&-i&0\end{pmatrix}$$

$$[\hat S_y,\hat S_z]=\frac{i\hbar^2}{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}=i\hbar\hat S_x$$

**Tercer conmutador.**

$$\hat S_z\hat S_x=\frac{\hbar^2}{\sqrt2}\begin{pmatrix}0&1&0\\0&0&0\\0&-1&0\end{pmatrix}$$

$$\hat S_x\hat S_z=\frac{\hbar^2}{\sqrt2}\begin{pmatrix}0&0&0\\1&0&-1\\0&0&0\end{pmatrix}$$

$$[\hat S_z,\hat S_x]=\frac{\hbar^2}{\sqrt2}\begin{pmatrix}0&1&0\\-1&0&1\\0&-1&0\end{pmatrix}=i\hbar\hat S_y$$

La última igualdad usa $i\cdot(-i)=1$ e $i\cdot i=-1$ en los elementos de $\hat S_y$.

(b) $\hat S_z$ es diagonal. Los resultados posibles son sus valores propios, y los vectores propios son los de la base:

$$\hbar:\ |1\rangle=\begin{pmatrix}1\\0\\0\end{pmatrix}$$

$$0:\ |0\rangle=\begin{pmatrix}0\\1\\0\end{pmatrix}$$

$$-\hbar:\ |{-1}\rangle=\begin{pmatrix}0\\0\\1\end{pmatrix}$$

(c) **Norma.**

$$\langle\phi|\phi\rangle=|1|^2+|i|^2+|-2|^2=6$$

El estado normalizado es $|\phi\rangle/\sqrt6$.

**Probabilidades.** Son los módulos al cuadrado de cada componente, divididos entre 6:

$$P(\hbar)=\frac{|1|^2}6=\frac16$$

$$P(0)=\frac{|i|^2}6=\frac16$$

$$P(-\hbar)=\frac{|-2|^2}6=\frac23$$

(d) $$\frac16+\frac16+\frac23=1$$

Los tres estados forman una base completa: la medida siempre da uno de esos tres resultados.
