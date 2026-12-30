---
title: Transversalidad de las ondas planas
topics: [ondas]
---

# pt

Considere um conjunto de soluções de ondas planas eletromagnéticas no vácuo, cujos campos (elétrico e magnético) são descritos pela parte real de funções: $\vec u(\vec x,t)=\vec Ae^{i(\vec k\cdot\vec x-\omega t)}$, onde $\vec k$ é o vetor de onda, que determina a direção de propagação da onda, e $\omega$ é a frequência angular, que se relaciona com o vetor de onda por $\omega=v|\vec k|$, onde $v=1/\sqrt{\epsilon\mu}$ é a velocidade de propagação das ondas.

(a) Mostre que o divergente de $\vec u(\vec x,t)$ satisfaz: $\vec\nabla\cdot\vec u=i\vec k\cdot\vec u$;

(b) Mostre que o rotacional de $\vec u(\vec x,t)$ satisfaz: $\vec\nabla\times\vec u=i\vec k\times\vec u$;

(c) Demonstre que as ondas são transversais e que os vetores $\vec E$, $\vec B$ e $\vec k$ são mutuamente perpendiculares.

# es

Considera un conjunto de soluciones de ondas planas electromagnéticas en el vacío, cuyos campos (eléctrico y magnético) se describen con la parte real de funciones: $\vec u(\vec x,t)=\vec Ae^{i(\vec k\cdot\vec x-\omega t)}$, donde $\vec k$ es el vector de onda, que determina la dirección de propagación de la onda, y $\omega$ es la frecuencia angular, que se relaciona con el vector de onda por $\omega=v|\vec k|$, donde $v=1/\sqrt{\epsilon\mu}$ es la velocidad de propagación de las ondas.

(a) Muestra que la divergencia de $\vec u(\vec x,t)$ satisface: $\vec\nabla\cdot\vec u=i\vec k\cdot\vec u$.

(b) Muestra que el rotacional de $\vec u(\vec x,t)$ satisface: $\vec\nabla\times\vec u=i\vec k\times\vec u$.

(c) Demuestra que las ondas son transversales y que los vectores $\vec E$, $\vec B$ y $\vec k$ son perpendiculares entre sí.

# pistas

(a) Escribe $\vec k\cdot\vec x=k_xx+k_yy+k_zz$ y deriva cada componente. $\vec A$ es constante.

(b) Calcula solo la componente $x$ del rotacional. Las otras dos se obtienen igual.

(c) Aplica (a) y (b) a las ecuaciones de Maxwell sin cargas ni corrientes.

# resultados

(a) Tu respuesta debe decir que derivar respecto a $x_j$ equivale a multiplicar por $ik_j$.

(b) Tu respuesta debe incluir al menos una componente completa: $(\vec\nabla\times\vec u)_x=i(k_yu_z-k_zu_y)$.

(c) Tu respuesta debe incluir:

- $\vec k\cdot\vec E=0$, por la ley de Gauss
- $\vec k\cdot\vec B=0$, porque $\vec\nabla\cdot\vec B=0$
- $\vec B=\dfrac{\vec k\times\vec E}\omega$, por la ley de Faraday

# solución

(a) **Una derivada.** La única dependencia de $x$ está en el exponente, a través de $k_xx$:

$$\frac{\partial\vec u}{\partial x}=\vec A\,\frac{\partial}{\partial x}e^{i(\vec k\cdot\vec x-\omega t)}=ik_x\,\vec u$$

Lo mismo vale para $y$ y $z$, con $ik_y$ e $ik_z$.

**Divergencia.**

$$\vec\nabla\cdot\vec u=\frac{\partial u_x}{\partial x}+\frac{\partial u_y}{\partial y}+\frac{\partial u_z}{\partial z}$$

$$\vec\nabla\cdot\vec u=ik_xu_x+ik_yu_y+ik_zu_z=i\vec k\cdot\vec u$$

(b) **Componente $x$.** Con las derivadas de (a):

$$(\vec\nabla\times\vec u)_x=\frac{\partial u_z}{\partial y}-\frac{\partial u_y}{\partial z}$$

$$(\vec\nabla\times\vec u)_x=i(k_yu_z-k_zu_y)=i(\vec k\times\vec u)_x$$

**Las otras dos.** Se obtienen al rotar los índices $x\to y\to z\to x$:

$$(\vec\nabla\times\vec u)_y=i(k_zu_x-k_xu_z)$$

$$(\vec\nabla\times\vec u)_z=i(k_xu_y-k_yu_x)$$

Las tres juntas dan:

$$\vec\nabla\times\vec u=i\vec k\times\vec u$$

(c) **Ondas transversales.** Sin cargas, las dos divergencias son nulas. Por (a):

$$\vec\nabla\cdot\vec E=0\;\Rightarrow\;\vec k\cdot\vec E=0$$

$$\vec\nabla\cdot\vec B=0\;\Rightarrow\;\vec k\cdot\vec B=0$$

Los dos campos son perpendiculares a la dirección de propagación.

**Ley de Faraday.** La derivada temporal multiplica por $-i\omega$:

$$\vec\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$$

$$i\vec k\times\vec E=i\omega\vec B$$

$$\vec B=\frac{\vec k\times\vec E}\omega$$

Un producto vectorial es perpendicular a sus dos factores, así que $\vec B\perp\vec E$ y $\vec B\perp\vec k$. Los tres vectores son perpendiculares entre sí.

**Campos reales.** Como $\vec k$ y $\omega$ son reales, la parte real cumple las mismas relaciones:

$$\text{Re}\,\vec B=\frac{\vec k\times\text{Re}\,\vec E}\omega$$

Los campos físicos también son perpendiculares en cada punto e instante.
