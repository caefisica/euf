---
title: Choque con un satélite
topics: [gravitacion, muchas-particulas]
---

# pt

Um satélite artificial de massa $m$ está em órbita elíptica em torno da Terra. Admita que a Terra seja uma esfera de densidade uniforme com raio $R$ e massa $M$, e denote por $G$ a constante de gravitação universal. Considere conhecidos $d$ e $D$, as distâncias entre o centro da Terra e o satélite nos pontos de menor e maior afastamento, respectivamente. Uma partícula de massa $m_0$ menor do que $m$, choca-se centralmente e de forma completamente inelástica com o satélite no ponto de menor afastamento da Terra. No instante da colisão, o satélite e a partícula tinham velocidades iguais em módulo, mas com sentidos opostos.

(a) Obtenha a velocidade $v_S$ do sistema satélite-partícula *imediatamente após* a colisão em termos de $v_p$, a velocidade no ponto de menor afastamento.

(b) Expresse o momento angular do satélite nos pontos de mínimo e máximo afastamento em termos de $v_p$ e de $v_a$ (a velocidade no ponto de maior afastamento), respectivamente, antes da colisão.

(c) Obtenha a velocidade $v_p$, antes da colisão, em termos de $M$, $d$, $D$ e $G$.

(d) Obtenha a energia $E_S$ e o momento angular $L_S$ do sistema satélite-partícula, depois da colisão, em termos de $m_0$ e das grandezas que caracterizam o movimento do satélite antes da colisão.

# es

Un satélite artificial de masa $m$ está en órbita elíptica alrededor de la Tierra. Supón que la Tierra es una esfera de densidad uniforme con radio $R$ y masa $M$, y llama $G$ a la constante de gravitación universal. Se conocen $d$ y $D$, las distancias entre el centro de la Tierra y el satélite en los puntos de menor y mayor alejamiento, respectivamente. Una partícula de masa $m_0$, menor que $m$, choca frontalmente y de forma completamente inelástica con el satélite en el punto de menor alejamiento de la Tierra. En el instante de la colisión, el satélite y la partícula tenían velocidades iguales en módulo, pero con sentidos opuestos.

(a) Obtén la velocidad $v_S$ del sistema satélite-partícula *inmediatamente después* de la colisión en términos de $v_p$, la velocidad en el punto de menor alejamiento.

(b) Expresa el momento angular del satélite en los puntos de mínimo y máximo alejamiento en términos de $v_p$ y de $v_a$ (la velocidad en el punto de mayor alejamiento), respectivamente, antes de la colisión.

(c) Obtén la velocidad $v_p$, antes de la colisión, en términos de $M$, $d$, $D$ y $G$.

(d) Obtén la energía $E_S$ y el momento angular $L_S$ del sistema satélite-partícula, después de la colisión, en términos de $m_0$ y de las magnitudes que caracterizan el movimiento del satélite antes de la colisión.

# pistas

(a) En la colisión se conserva el momento lineal. La partícula lleva velocidad $-v_p$.

(b) En esos dos puntos la velocidad es perpendicular al radio.

(c) Combina la conservación del momento angular y la de la energía entre los dos puntos.

(d) Justo después del choque el sistema sigue a una distancia $d$ de la Tierra, con masa $m+m_0$ y velocidad $v_S$.

# resultados

(a) $v_S=\dfrac{m-m_0}{m+m_0}\,v_p$

(b) $L=mv_pd=mv_aD$

(c) $v_p=\sqrt{\dfrac{2GMD}{d(d+D)}}$

(d) Con $v_p$ de (c):

- $L_S=(m-m_0)\,v_pd$
- $E_S=\dfrac{(m-m_0)^2}{2(m+m_0)}\,v_p^2\allowbreak-\dfrac{GM(m+m_0)}d$

# solución

(a) El choque es instantáneo y se conserva el momento lineal. La partícula va en sentido opuesto al satélite y después quedan unidos:

$$mv_p-m_0v_p=(m+m_0)v_S$$

$$v_S=\frac{m-m_0}{m+m_0}\,v_p$$

Como $m_0<m$, el conjunto sigue en el sentido del satélite.

(b) En los puntos de menor y mayor alejamiento la velocidad es perpendicular al radio, así que $L=mvr$:

$$L=mv_pd\quad\text{(mínimo)}$$

$$L=mv_aD\quad\text{(máximo)}$$

La gravedad es una fuerza central y $L$ se conserva: los dos valores son iguales.

(c) **Momento angular.** De (b):

$$v_a=\frac dDv_p$$

**Energía.** Es la misma en los dos puntos. Dividida entre $m$:

$$\frac{v_p^2}2-\frac{GM}d=\frac{v_a^2}2-\frac{GM}D$$

Se sustituye $v_a$ y se agrupa:

$$\frac{v_p^2}2\bigg(1-\frac{d^2}{D^2}\bigg)=GM\bigg(\frac1d-\frac1D\bigg)$$

$$\frac{v_p^2}2\cdot\frac{(D-d)(D+d)}{D^2}=GM\,\frac{D-d}{dD}$$

$$v_p=\sqrt{\frac{2GMD}{d(d+D)}}$$

(d) **Momento angular.** Justo después del choque la velocidad $v_S$ sigue siendo perpendicular al radio $d$:

$$L_S=(m+m_0)v_Sd=(m-m_0)v_pd$$

$$L_S=(m-m_0)\sqrt{\frac{2GMdD}{d+D}}$$

**Energía.** La masa es $m+m_0$ y la distancia $d$:

$$E_S=\frac12(m+m_0)v_S^2-\frac{GM(m+m_0)}d$$

$$E_S=\frac{(m-m_0)^2}{2(m+m_0)}v_p^2-\frac{GM(m+m_0)}d$$

Con $v_p$ de (c):

$$E_S=\frac{GM}d\bigg[\frac{(m-m_0)^2}{m+m_0}\,\frac D{d+D}\allowbreak-(m+m_0)\bigg]$$

El corchete es negativo, así que la nueva órbita también es ligada.
