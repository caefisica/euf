---
title: Campo magnético de una onda plana que viaja en y
topics: [ondas, maxwell]
paper: false
---
# pt
O campo elétrico de uma onda plana que se propaga no vácuo é dado por

$$\mathbf E(\mathbf r,t)=E_0(\hat x+\hat z)e^{-i(\omega t-ky)},$$

sendo $\mathbf k=k\hat y$ o vetor de onda. Determine o campo magnético $\mathbf B(\mathbf r,t)$.

- [x] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t-ky)}(\hat x-\hat z)$
- [ ] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t-ky)}(\hat y+\hat z)$
- [ ] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t-ky)}(\hat x+\hat z)$
- [ ] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t+ky)}\hat y$
- [ ] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t+ky)}\hat x$

# es
El campo eléctrico de una onda plana que se propaga en el vacío es

$$\mathbf E(\mathbf r,t)=E_0(\hat x+\hat z)e^{-i(\omega t-ky)},$$

donde $\mathbf k=k\hat y$ es el vector de onda. Determina el campo magnético $\mathbf B(\mathbf r,t)$.

# pistas
1. En una onda plana en el vacío, $\mathbf E$, $\mathbf B$ y $\mathbf k$ son perpendiculares entre sí. $\mathbf E$ y $\mathbf B$ comparten la misma fase.
2. La ley de Faraday, $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$, se reduce a $\mathbf k\times\mathbf E=\omega\mathbf B$.
3. Los productos que necesitas son $\hat y\times\hat x$ y $\hat y\times\hat z$. Cuida el signo de cada uno con el ciclo $x\to y\to z\to x$.

# errores

1. Tiene una componente en $\hat y$, la dirección en que se propaga la onda. En el vacío, $\mathbf B$ es perpendicular a esa dirección.
2. Es paralelo a $\mathbf E$. En una onda plana, los dos campos son perpendiculares entre sí.
3. Apunta en $\hat y$, la dirección de propagación. Además, la fase $\omega t+ky$ es la de una onda que viaja en sentido contrario.
4. No es perpendicular a $\mathbf E$, porque $(\hat x+\hat z)\cdot\hat x=1$. Además, la fase $\omega t+ky$ es la de una onda que viaja en sentido contrario.

# solución
La ley de Faraday relaciona los dos campos de la onda:

$$\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}$$

**Las derivadas.** Los dos campos llevan el mismo factor $e^{i(ky-\omega t)}$, que es la exponencial del enunciado escrita con un solo signo. Derivar respecto de $y$ lo multiplica por $ik$, y derivar respecto de $t$, por $-i\omega$. No depende de $x$ ni de $z$. Entonces $\nabla$ actúa como $i\mathbf k$, con $\mathbf k=k\hat y$:

$$i\mathbf k\times\mathbf E=i\omega\mathbf B\quad\Rightarrow\quad\mathbf B=\frac{1}{\omega}\,\mathbf k\times\mathbf E$$

**El módulo.** En el vacío $\omega=ck$, así que $k/\omega=1/c$:

$$\mathbf B=\frac1c\,\hat y\times\mathbf E$$

**La dirección.** Los productos son $\hat y\times\hat x=-\hat z$ y $\hat y\times\hat z=\hat x$, y la suma es

$$\hat y\times(\hat x+\hat z)=\hat x-\hat z$$

Queda

$$\mathbf B=\frac{E_0}{c}\,e^{-i(\omega t-ky)}(\hat x-\hat z)$$

La fase es la misma que la de $\mathbf E$.

**Comprobación.** $(\hat x+\hat z)\cdot(\hat x-\hat z)=0$: los campos son perpendiculares. Además, $(\hat x+\hat z)\times(\hat x-\hat z)=2\hat y$, así que $\mathbf E\times\mathbf B$ apunta en el sentido de $\mathbf k$.

**Error común.** Invertir el orden del producto y calcular $\mathbf E\times\mathbf k$. Eso cambia el signo de $\mathbf B$, y la energía viajaría en sentido contrario a la onda.
