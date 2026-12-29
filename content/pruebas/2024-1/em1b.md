---
title: Campo magnético de una onda plana que viaja en x
topics: [ondas, maxwell]
paper: false
---
# pt
O campo elétrico de uma onda plana que se propaga no vácuo é dado por

$$\mathbf E(\mathbf r,t)=E_0(\hat y+\hat z)e^{-i(\omega t-kx)},$$

sendo $\mathbf k=k\hat x$ o vetor de onda. Determine o campo magnético $\mathbf B(\mathbf r,t)$.

- [x] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t-kx)}(\hat z-\hat y)$
- [ ] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t-kx)}(\hat y+\hat z)$
- [ ] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t-kx)}(\hat x-\hat z)$
- [ ] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t+kx)}\hat y$
- [ ] $\mathbf B(\mathbf r,t)=\dfrac{E_0}{c}$ $e^{-i(\omega t+kx)}\hat x$

# es
El campo eléctrico de una onda plana que se propaga en el vacío es

$$\mathbf E(\mathbf r,t)=E_0(\hat y+\hat z)e^{-i(\omega t-kx)},$$

donde $\mathbf k=k\hat x$ es el vector de onda. Determina el campo magnético $\mathbf B(\mathbf r,t)$.

# pistas
1. En una onda plana en el vacío, $\mathbf E$, $\mathbf B$ y $\mathbf k$ son perpendiculares entre sí. $\mathbf E$ y $\mathbf B$ comparten la misma fase.
2. La ley de Faraday, $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$, se reduce a $\mathbf k\times\mathbf E=\omega\mathbf B$.
3. Los productos que necesitas son $\hat x\times\hat y$ y $\hat x\times\hat z$. Cuida el signo de cada uno con el ciclo $x\to y\to z\to x$.

# errores

1. Es paralelo a $\mathbf E$. En una onda plana, los dos campos son perpendiculares entre sí.
2. Tiene una componente en $\hat x$, la dirección en que se propaga la onda. En el vacío, $\mathbf B$ es perpendicular a esa dirección.
3. No es perpendicular a $\mathbf E$, porque $(\hat y+\hat z)\cdot\hat y=1$. Además, la fase $\omega t+kx$ es la de una onda que viaja en sentido contrario.
4. Apunta en $\hat x$, la dirección de propagación. Además, la fase $\omega t+kx$ es la de una onda que viaja en sentido contrario.

# solución
La ley de Faraday relaciona los dos campos de la onda:

$$\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}$$

**Las derivadas.** Los dos campos llevan el mismo factor $e^{i(kx-\omega t)}$, que es la exponencial del enunciado escrita con un solo signo. Derivar respecto de $x$ lo multiplica por $ik$, y derivar respecto de $t$, por $-i\omega$. No depende de $y$ ni de $z$. Entonces $\nabla$ actúa como $i\mathbf k$, con $\mathbf k=k\hat x$:

$$i\mathbf k\times\mathbf E=i\omega\mathbf B\quad\Rightarrow\quad\mathbf B=\frac{1}{\omega}\,\mathbf k\times\mathbf E$$

**El módulo.** En el vacío $\omega=ck$, así que $k/\omega=1/c$:

$$\mathbf B=\frac1c\,\hat x\times\mathbf E$$

**La dirección.** Los productos son $\hat x\times\hat y=\hat z$ y $\hat x\times\hat z=-\hat y$, y la suma es

$$\hat x\times(\hat y+\hat z)=\hat z-\hat y$$

Queda

$$\mathbf B=\frac{E_0}{c}\,e^{-i(\omega t-kx)}(\hat z-\hat y)$$

La fase es la misma que la de $\mathbf E$.

**Comprobación.** $(\hat y+\hat z)\cdot(\hat z-\hat y)=0$: los campos son perpendiculares. Además, $(\hat y+\hat z)\times(\hat z-\hat y)=2\hat x$, así que $\mathbf E\times\mathbf B$ apunta en el sentido de $\mathbf k$.

**Error común.** Invertir el orden del producto y calcular $\mathbf E\times\mathbf k$. Eso cambia el signo de $\mathbf B$, y la energía viajaría en sentido contrario a la onda.
