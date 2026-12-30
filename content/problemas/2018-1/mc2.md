---
title: Una partícula dentro de un cono
topics: [lagrange]
---

# pt

Considere uma partícula de massa $m$ que se movimenta na superfície interna de um cone cuja ponta é a origem do sistema de coordenadas e cujo eixo é o semi-eixo $z>0$. A equação da superfície do cone em coordenadas cilíndricas ($\rho$, $\varphi$ e $z$) é $z=\rho$. A partícula está sob a ação do campo gravitacional $\mathbf g=-g\hat{\mathbf z}$.

(a) Escreva a lagrangiana da partícula em termos de $\rho$, $\varphi$, $\dot\rho$ e $\dot\varphi$.

(b) Determine as equações de movimento da partícula.

(c) Calcule o **vetor** momento angular da partícula $\mathbf L$ em termos das coordenadas cilíndricas $\rho$, $\varphi$ e $z$ e dos vetores unitários $\hat{\boldsymbol\rho}$, $\hat{\boldsymbol\varphi}$ e $\hat{\mathbf z}$. Determine qual componente de $\mathbf L$ é conservada.

(d) A partir das equações de movimento derivadas no item (b), mostre que a partícula pode apresentar uma órbita circular de raio $\rho_0$. Determine a frequência angular dessa órbita em termos de $g$ e $\rho_0$.

# es

Considera una partícula de masa $m$ que se mueve en la superficie interna de un cono cuya punta es el origen de coordenadas y cuyo eje es el semieje $z>0$. La ecuación de la superficie del cono en coordenadas cilíndricas ($\rho$, $\varphi$ y $z$) es $z=\rho$. La partícula está bajo la acción del campo gravitatorio $\mathbf g=-g\hat{\mathbf z}$.

(a) Escribe la lagrangiana de la partícula en términos de $\rho$, $\varphi$, $\dot\rho$ y $\dot\varphi$.

(b) Determina las ecuaciones de movimiento de la partícula.

(c) Calcula el **vector** momento angular de la partícula $\mathbf L$ en términos de las coordenadas cilíndricas $\rho$, $\varphi$ y $z$ y de los vectores unitarios $\hat{\boldsymbol\rho}$, $\hat{\boldsymbol\varphi}$ y $\hat{\mathbf z}$. Determina qué componente de $\mathbf L$ se conserva.

(d) A partir de las ecuaciones de movimiento de (b), muestra que la partícula puede tener una órbita circular de radio $\rho_0$. Determina la frecuencia angular de esa órbita en términos de $g$ y $\rho_0$.

# pistas

(a) En cilíndricas, $v^2=\dot\rho^2+\rho^2\dot\varphi^2+\dot z^2$. Usa el cono para eliminar $z$.

(b) Hay una ecuación por cada coordenada. ¿Aparece $\varphi$ en la lagrangiana?

(c) Escribe $\mathbf r=\rho\hat{\boldsymbol\rho}+z\hat{\mathbf z}$ y haz el producto con $m\mathbf v$.

(d) En una órbita circular, $\rho=\rho_0$ todo el tiempo.

# resultados

(a) $\mathcal L=m\dot\rho^2+\dfrac12m\rho^2\dot\varphi^2-mg\rho$

(b) Son dos:

- $2\ddot\rho-\rho\dot\varphi^2+g=0$
- $\dfrac{d}{dt}\left(m\rho^2\dot\varphi\right)=0$

(c) $\mathbf L=m\rho\dot\varphi\,(\rho\,\hat{\mathbf z}-z\,\hat{\boldsymbol\rho})$, con $z=\rho$. Se conserva $L_z=m\rho^2\dot\varphi$.

(d) $\dot\varphi=\sqrt{g/\rho_0}$. Tu respuesta debe mostrar que $\rho=\rho_0$ con esa $\dot\varphi$ constante cumple las dos ecuaciones.

# solución

(a) En el cono $z=\rho$, así que $\dot z=\dot\rho$:

$$T=\frac12m(\dot\rho^2+\rho^2\dot\varphi^2+\dot z^2)$$

$$T=m\dot\rho^2+\frac12m\rho^2\dot\varphi^2$$

La energía potencial es $V=mgz=mg\rho$:

$$\mathcal L=m\dot\rho^2+\frac12m\rho^2\dot\varphi^2-mg\rho$$

(b) **Para $\rho$.**

$$\frac{d}{dt}\frac{\partial\mathcal L}{\partial\dot\rho}=2m\ddot\rho,\qquad\frac{\partial\mathcal L}{\partial\rho}=m\rho\dot\varphi^2-mg$$

$$2\ddot\rho-\rho\dot\varphi^2+g=0$$

**Para $\varphi$.** La lagrangiana no depende de $\varphi$:

$$\frac{d}{dt}\left(m\rho^2\dot\varphi\right)=0$$

$$\rho\ddot\varphi+2\dot\rho\dot\varphi=0$$

(c) **Vector.** La posición y la velocidad son

$$\mathbf r=\rho\hat{\boldsymbol\rho}+z\hat{\mathbf z}$$

$$\mathbf v=\dot\rho\hat{\boldsymbol\rho}+\rho\dot\varphi\hat{\boldsymbol\varphi}+\dot z\hat{\mathbf z}$$

Con $\hat{\boldsymbol\rho}\times\hat{\boldsymbol\varphi}=\hat{\mathbf z}$, $\hat{\boldsymbol\varphi}\times\hat{\mathbf z}=\hat{\boldsymbol\rho}$ y $\hat{\mathbf z}\times\hat{\boldsymbol\rho}=\hat{\boldsymbol\varphi}$, el producto $\mathbf L=m\,\mathbf r\times\mathbf v$ tiene estas componentes:

- $L_\rho=-mz\rho\dot\varphi$
- $L_\varphi=m(z\dot\rho-\rho\dot z)=0$, porque $z=\rho$ y $\dot z=\dot\rho$
- $L_z=m\rho^2\dot\varphi$

$$\mathbf L=m\rho\dot\varphi\,(\rho\,\hat{\mathbf z}-z\,\hat{\boldsymbol\rho})$$

**Conservación.** La ecuación de $\varphi$ dice que $L_z$ es constante. La parte horizontal no se conserva: apunta según $-\hat{\boldsymbol\rho}$, que gira con la partícula.

(d) Probamos $\rho=\rho_0$ constante, con $\dot\rho=\ddot\rho=0$. La ecuación de $\rho$ queda

$$-\rho_0\dot\varphi^2+g=0\;\Rightarrow\;\dot\varphi=\sqrt{\frac{g}{\rho_0}}$$

Esta $\dot\varphi$ es constante, así que $m\rho_0^2\dot\varphi$ también lo es y la ecuación de $\varphi$ se cumple. La órbita circular existe para cualquier $\rho_0>0$.
