---
title: Momento angular de una onda circular
topics: [ondas, maxwell]
---

# pt

Uma onda eletromagnética plana monocromática que se propaga no vácuo com polarização circular é descrita, **em notação complexa**, pelo campo elétrico $\tilde{\mathbf E}(\mathbf r,t)=E_0e^{i(kz-\omega t)}(\hat{\mathbf x}+i\hat{\mathbf y})$, onde $\omega=ck$ é a frequência angular, $c$ é a velocidade da luz no vácuo, $k$ é o número de onda, $E_0$ é uma amplitude real e $i=\sqrt{-1}$.

(a) Encontre o campo elétrico *real* (físico) $\mathbf E(\mathbf r,t)$.

(b) Encontre o campo magnético *real* (físico) $\mathbf B(\mathbf r,t)$ usando as equações de Maxwell. Se preferir, utilize $\nabla\to i\mathbf k$.

(c) Calcule a densidade de momento linear da onda eletromagnética $\mathbf g=\epsilon_0\mathbf E\times\mathbf B$.

(d) Calcule a densidade de momento angular da onda eletromagnética $\boldsymbol\ell=\mathbf r\times\mathbf g$. Dica: use coordenadas cilíndricas $\mathbf r=\rho\hat{\boldsymbol\rho}+z\hat{\mathbf z}$.

# es

Una onda electromagnética plana monocromática que se propaga en el vacío con polarización circular se describe, **en notación compleja**, con el campo eléctrico $\tilde{\mathbf E}(\mathbf r,t)=E_0e^{i(kz-\omega t)}(\hat{\mathbf x}+i\hat{\mathbf y})$, donde $\omega=ck$ es la frecuencia angular, $c$ es la velocidad de la luz en el vacío, $k$ es el número de onda, $E_0$ es una amplitud real e $i=\sqrt{-1}$.

(a) Encuentra el campo eléctrico *real* (físico) $\mathbf E(\mathbf r,t)$.

(b) Encuentra el campo magnético *real* (físico) $\mathbf B(\mathbf r,t)$ con las ecuaciones de Maxwell. Si prefieres, usa $\nabla\to i\mathbf k$.

(c) Calcula la densidad de momento lineal de la onda electromagnética $\mathbf g=\epsilon_0\mathbf E\times\mathbf B$.

(d) Calcula la densidad de momento angular de la onda electromagnética $\boldsymbol\ell=\mathbf r\times\mathbf g$. Pista: usa coordenadas cilíndricas $\mathbf r=\rho\hat{\boldsymbol\rho}+z\hat{\mathbf z}$.

# pistas

(a) El campo físico es la parte real. Usa $e^{i\varphi}=\cos\varphi+i\sin\varphi$.

(b) La ley de Faraday da $\mathbf k\times\tilde{\mathbf E}=\omega\tilde{\mathbf B}$, con $\mathbf k=k\hat{\mathbf z}$.

(c) $\hat{\mathbf x}\times\hat{\mathbf y}=\hat{\mathbf z}$, y los productos de un vector consigo mismo son cero.

(d) $\hat{\boldsymbol\rho}\times\hat{\mathbf z}=-\hat{\boldsymbol\varphi}$.

# resultados

(a) $\mathbf E=E_0[\cos(kz-\omega t)\,\hat{\mathbf x}\allowbreak-\sin(kz-\omega t)\,\hat{\mathbf y}]$

(b) $\mathbf B=\dfrac{E_0}c[\sin(kz-\omega t)\,\hat{\mathbf x}\allowbreak+\cos(kz-\omega t)\,\hat{\mathbf y}]$

(c) $\mathbf g=\dfrac{\epsilon_0E_0^2}c\,\hat{\mathbf z}$

(d) $\boldsymbol\ell=-\dfrac{\epsilon_0E_0^2}c\rho\,\hat{\boldsymbol\varphi}$

# solución

(a) Sea $\alpha=kz-\omega t$. Desarrollamos el producto:

$$\begin{aligned}&(\cos\alpha+i\sin\alpha)(\hat{\mathbf x}+i\hat{\mathbf y})\\&\quad=\cos\alpha\,\hat{\mathbf x}-\sin\alpha\,\hat{\mathbf y}\\&\qquad+i(\sin\alpha\,\hat{\mathbf x}+\cos\alpha\,\hat{\mathbf y})\end{aligned}$$

La parte real es el campo físico:

$$\mathbf E=E_0\left(\cos\alpha\,\hat{\mathbf x}-\sin\alpha\,\hat{\mathbf y}\right)$$

(b) **Ley de Faraday.** En $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$, con $\nabla\to i\mathbf k$ y $\partial/\partial t\to-i\omega$:

$$i\mathbf k\times\tilde{\mathbf E}=i\omega\tilde{\mathbf B}$$

$$\tilde{\mathbf B}=\frac k\omega\hat{\mathbf z}\times\tilde{\mathbf E}=\frac1c\hat{\mathbf z}\times\tilde{\mathbf E}$$

**Parte real.** El factor $\hat{\mathbf z}/c$ es real, así que la misma relación vale para los campos físicos. Con $\hat{\mathbf z}\times\hat{\mathbf x}=\hat{\mathbf y}$ y $\hat{\mathbf z}\times\hat{\mathbf y}=-\hat{\mathbf x}$:

$$\mathbf B=\frac{E_0}c\left(\sin\alpha\,\hat{\mathbf x}+\cos\alpha\,\hat{\mathbf y}\right)$$

(c) Solo contribuyen los productos cruzados entre $\hat{\mathbf x}$ e $\hat{\mathbf y}$:

$$\mathbf E\times\mathbf B=\frac{E_0^2}c\left(\cos^2\alpha+\sin^2\alpha\right)\hat{\mathbf z}$$

$$\mathbf g=\frac{\epsilon_0E_0^2}c\,\hat{\mathbf z}$$

No depende del tiempo ni de la posición.

(d) La parte $z\hat{\mathbf z}$ de $\mathbf r$ es paralela a $\mathbf g$ y no contribuye:

$$\boldsymbol\ell=\rho\hat{\boldsymbol\rho}\times\frac{\epsilon_0E_0^2}c\hat{\mathbf z}$$

Como $\hat{\boldsymbol\rho}\times\hat{\mathbf z}=-\hat{\boldsymbol\varphi}$,

$$\boldsymbol\ell=-\frac{\epsilon_0E_0^2}c\rho\,\hat{\boldsymbol\varphi}$$
