---
title: Oscilador plano con una fuerza constante
topics: [lagrange]
---

# pt

Uma partícula de massa $m$ movimenta-se em duas dimensões (plano $xy$) sob a ação de duas forças conservativas cujos potenciais são

$$U_1(y)=\lambda y\quad\text{e}\quad U_2(r)=\frac12kr^2,$$

onde $\lambda$ e $k$ são constantes positivas e $r=\sqrt{x^2+y^2}$ é a distância da partícula à origem do sistema de coordenadas.

(a) Determine o **vetor** força $\mathbf F_2$ associada ao potencial $U_2(r)$.

(b) Escreva a lagrangiana da partícula utilizando coordenadas polares no plano $r$ e $\theta$ e determine as equações de movimento correspondentes.

(c) Encontre a hamiltoniana do sistema. Lembre-se de que a hamiltoniana deve ser escrita em termos das coordenadas $r$ e $\theta$ e dos seus momentos canonicamente conjugados.

(d) Encontre o **vetor** momento angular $\mathbf L$ em termos das coordenadas polares $r$ e $\theta$. Determine sob qual condição o momento angular da partícula é conservado.

# es

Una partícula de masa $m$ se mueve en dos dimensiones (plano $xy$) bajo la acción de dos fuerzas conservativas cuyos potenciales son

$$U_1(y)=\lambda y\quad\text{y}\quad U_2(r)=\frac12kr^2,$$

donde $\lambda$ y $k$ son constantes positivas y $r=\sqrt{x^2+y^2}$ es la distancia de la partícula al origen del sistema de coordenadas.

(a) Determina el **vector** fuerza $\mathbf F_2$ asociado al potencial $U_2(r)$.

(b) Escribe la lagrangiana de la partícula en coordenadas polares $r$ y $\theta$ y determina las ecuaciones de movimiento correspondientes.

(c) Encuentra la hamiltoniana del sistema. Recuerda que debe quedar en términos de las coordenadas $r$ y $\theta$ y de sus momentos canónicamente conjugados.

(d) Encuentra el **vector** momento angular $\mathbf L$ en términos de las coordenadas polares $r$ y $\theta$. Determina bajo qué condición se conserva el momento angular de la partícula.

# pistas

(a) $\mathbf F=-\nabla U$, y $U_2$ solo depende de $r$.

(b) En polares, $v^2=\dot r^2+r^2\dot\theta^2$ y $y=r\sin\theta$.

(c) Calcula $p_r=\partial\mathcal L/\partial\dot r$ y $p_\theta=\partial\mathcal L/\partial\dot\theta$, y elimina las velocidades.

(d) $\mathbf L=\mathbf r\times m\mathbf v$. La ecuación de $\theta$ ya dice cuánto vale $dL/dt$.

# resultados

(a) $\mathbf F_2=-kr\,\hat{\mathbf r}=-k(x\hat{\mathbf x}+y\hat{\mathbf y})$

(b) $\mathcal L=\tfrac m2(\dot r^2+r^2\dot\theta^2)\allowbreak-\lambda r\sin\theta-\tfrac12kr^2$

$m\ddot r=mr\dot\theta^2-\lambda\sin\theta-kr$

$\dfrac{d}{dt}(mr^2\dot\theta)=-\lambda r\cos\theta$

(c) $H=\dfrac{p_r^2}{2m}+\dfrac{p_\theta^2}{2mr^2}\allowbreak+\lambda r\sin\theta+\tfrac12kr^2$

(d) $\mathbf L=mr^2\dot\theta\,\hat{\mathbf z}$. Se conserva para cualquier movimiento solo si $\lambda=0$. Con $\lambda>0$, solo en el movimiento a lo largo del eje $y$, donde $\mathbf L=0$.

# solución

(a) $U_2$ solo depende de $r$, así que su gradiente es radial:

$$\mathbf F_2=-\frac{dU_2}{dr}\hat{\mathbf r}=-kr\,\hat{\mathbf r}$$

(b) **Lagrangiana.** Con $v^2=\dot r^2+r^2\dot\theta^2$ y $U_1=\lambda r\sin\theta$:

$$\begin{aligned}\mathcal L={}&\frac m2\left(\dot r^2+r^2\dot\theta^2\right)\\&-\lambda r\sin\theta-\frac12kr^2\end{aligned}$$

**Ecuación de $r$.** $\partial\mathcal L/\partial\dot r=m\dot r$ y $\partial\mathcal L/\partial r=mr\dot\theta^2-\lambda\sin\theta-kr$:

$$m\ddot r=mr\dot\theta^2-\lambda\sin\theta-kr$$

**Ecuación de $\theta$.** $\partial\mathcal L/\partial\dot\theta=mr^2\dot\theta$ y $\partial\mathcal L/\partial\theta=-\lambda r\cos\theta$:

$$\frac{d}{dt}\left(mr^2\dot\theta\right)=-\lambda r\cos\theta$$

Al derivar y dividir entre $r$:

$$m(r\ddot\theta+2\dot r\dot\theta)=-\lambda\cos\theta$$

(c) **Momentos.**

$$p_r=m\dot r,\qquad p_\theta=mr^2\dot\theta$$

**Hamiltoniana.** Despejamos $\dot r=p_r/m$ y $\dot\theta=p_\theta/(mr^2)$ en $H=p_r\dot r+p_\theta\dot\theta-\mathcal L$. Los términos cinéticos quedan a la mitad y los potenciales cambian de signo:

$$\begin{aligned}H={}&\frac{p_r^2}{2m}+\frac{p_\theta^2}{2mr^2}\\&+\lambda r\sin\theta+\frac12kr^2\end{aligned}$$

(d) **Momento angular.** Con $\mathbf r=r\hat{\mathbf r}$ y $\mathbf v=\dot r\hat{\mathbf r}+r\dot\theta\hat{\boldsymbol\theta}$, solo contribuye la velocidad angular:

$$\mathbf L=mr\hat{\mathbf r}\times r\dot\theta\hat{\boldsymbol\theta}=mr^2\dot\theta\,\hat{\mathbf z}$$

Es $p_\theta$, el momento conjugado de $\theta$.

**Conservación.** Por la ecuación de $\theta$,

$$\frac{dL_z}{dt}=-\lambda r\cos\theta=-\lambda x$$

- Si $\lambda=0$, la fuerza es central y $\mathbf L$ se conserva siempre.
- Si $\lambda>0$, hace falta $x=0$ todo el tiempo. La partícula se mueve entonces sobre el eje $y$, con $\mathbf L=0$.
