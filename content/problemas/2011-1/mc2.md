---
title: Partícula dentro de un cono invertido
topics: [lagrange, oscilaciones]
---

# pt

Uma partícula de massa $m$ sob a ação da gravidade $g$ constante está vinculada a se mover no interior da superfície de um cone invertido cuja geratriz forma um ângulo $\alpha$ com o eixo do cone. O vértice do cone está na origem e seu eixo ao longo da direção vertical. O atrito pode ser desprezado.

(a) Determine a energia cinética e a energia potencial da partícula. Sugestão: utilize coordenadas esféricas.

(b) Escreva a lagrangiana do sistema e obtenha as equações do movimento.

(c) Há grandezas físicas conservadas no movimento dessa partícula? Se há, diga quais são essas grandezas, argumentando sobre como chegou à conclusão de que são conservadas.

(d) A partir da definição da hamiltoniana, obtenha sua forma explícita em termos das coordenadas e momentos generalizados, e compare-a com a energia mecânica da partícula.

(e) Mostre que a partícula em questão pode executar pequenas oscilações radiais em torno de um raio de equilíbrio $r_0$ e determine sua frequência. Compare o valor obtido com a frequência de revolução no movimento circular.

# es

Una partícula de masa $m$ bajo la acción de la gravedad $g$ constante está obligada a moverse en el interior de la superficie de un cono invertido cuya generatriz forma un ángulo $\alpha$ con el eje del cono. El vértice del cono está en el origen y su eje a lo largo de la dirección vertical. El roce se puede despreciar.

(a) Determina la energía cinética y la energía potencial de la partícula. Sugerencia: usa coordenadas esféricas.

(b) Escribe el lagrangiano del sistema y obtén las ecuaciones de movimiento.

(c) ¿Hay magnitudes físicas conservadas en el movimiento de esta partícula? Si las hay, di cuáles son y argumenta cómo llegaste a la conclusión de que se conservan.

(d) A partir de la definición del hamiltoniano, obtén su forma explícita en términos de las coordenadas y momentos generalizados, y compáralo con la energía mecánica de la partícula.

(e) Muestra que la partícula puede hacer pequeñas oscilaciones radiales alrededor de un radio de equilibrio $r_0$ y determina su frecuencia. Compara el valor obtenido con la frecuencia de revolución en el movimiento circular.

# pistas

(a) En el cono el ángulo polar es fijo, $\theta=\alpha$. Quedan $r$ y $\varphi$.

(b) Una ecuación de Euler-Lagrange para $r$ y otra para $\varphi$.

(c) ¿Qué coordenada no aparece en $L$? ¿Aparece el tiempo?

(d) $H=p_r\dot r+p_\varphi\dot\varphi-L$. Reemplaza las velocidades por los momentos.

(e) Elimina $\dot\varphi$ con $p_\varphi$ y escribe $r=r_0+\eta$, con $\eta$ pequeño.

# resultados

(a) Con $r$ la distancia al vértice:

- $T=\dfrac m2\big(\dot r^2+r^2\dot\varphi^2\sin^2\alpha\big)$
- $U=mgr\cos\alpha$

(b) $L=T-U$, y las ecuaciones son:

- $\ddot r-r\dot\varphi^2\sin^2\alpha+g\cos\alpha=0$
- $\dfrac d{dt}\big(mr^2\dot\varphi\sin^2\alpha\big)=0$

(c) Tu respuesta debe incluir las dos, con su razón:

- $p_\varphi=mr^2\dot\varphi\sin^2\alpha$, el momento angular en el eje, porque $\varphi$ no aparece en $L$
- la energía $T+U$, porque $t$ no aparece en $L$ y las fuerzas que trabajan son conservativas

(d) $H=\dfrac{p_r^2}{2m}+\dfrac{p_\varphi^2}{2mr^2\sin^2\alpha}\allowbreak+mgr\cos\alpha$, igual a la energía mecánica

(e) $\omega_r=\sqrt{\dfrac{3g\cos\alpha}{r_0}}=\sqrt3\sin\alpha\;\dot\varphi_0$, donde $\dot\varphi_0$ es la frecuencia de revolución

# solución

(a) **Coordenadas.** $r$ es la distancia al vértice y $\theta=\alpha$ es constante. La velocidad tiene dos componentes perpendiculares: $\dot r$ a lo largo de la generatriz y $r\sin\alpha\,\dot\varphi$ alrededor del eje:

$$T=\frac m2\big(\dot r^2+r^2\dot\varphi^2\sin^2\alpha\big)$$

La altura es $z=r\cos\alpha$:

$$U=mgr\cos\alpha$$

(b) **Lagrangiano.**

$$L=\frac m2\big(\dot r^2+r^2\dot\varphi^2\sin^2\alpha\big)\allowbreak-mgr\cos\alpha$$

**Ecuación de $r$.** $\frac d{dt}\frac{\partial L}{\partial\dot r}=\frac{\partial L}{\partial r}$:

$$m\ddot r=mr\dot\varphi^2\sin^2\alpha-mg\cos\alpha$$

**Ecuación de $\varphi$.** $\frac{\partial L}{\partial\varphi}=0$:

$$\frac d{dt}\big(mr^2\dot\varphi\sin^2\alpha\big)=0$$

(c) **Momento angular en el eje.** $\varphi$ no aparece en $L$, así que su momento conjugado es constante:

$$p_\varphi=\frac{\partial L}{\partial\dot\varphi}=mr^2\dot\varphi\sin^2\alpha$$

Físicamente, ni la gravedad ni la normal tienen torque a lo largo del eje.

**Energía.** $t$ no aparece en $L$, así que $H$ es constante. La normal es perpendicular a la velocidad y no trabaja, y la gravedad es conservativa: $E=T+U$ se conserva.

(d) **Momentos.**

$$p_r=m\dot r,\qquad p_\varphi=mr^2\dot\varphi\sin^2\alpha$$

**Definición.** $H=p_r\dot r+p_\varphi\dot\varphi-L$. Con $\dot r=\dfrac{p_r}m$ y $\dot\varphi=\dfrac{p_\varphi}{mr^2\sin^2\alpha}$:

$$p_r\dot r+p_\varphi\dot\varphi=\frac{p_r^2}m+\frac{p_\varphi^2}{mr^2\sin^2\alpha}=2T$$

$$H=2T-(T-U)=T+U$$

$$H=\frac{p_r^2}{2m}+\frac{p_\varphi^2}{2mr^2\sin^2\alpha}\allowbreak+mgr\cos\alpha$$

Es la energía mecánica.

(e) **Ecuación solo en $r$.** Se reemplaza $\dot\varphi$ en la ecuación de $r$:

$$\ddot r=\frac{p_\varphi^2}{m^2r^3\sin^2\alpha}-g\cos\alpha$$

**Equilibrio.** $\ddot r=0$ en $r_0$:

$$\frac{p_\varphi^2}{m^2r_0^3\sin^2\alpha}=g\cos\alpha$$

**Pequeña desviación.** Con $r=r_0+\eta$, $\dfrac1{r^3}\approx\dfrac1{r_0^3}\bigg(1-\dfrac{3\eta}{r_0}\bigg)$:

$$\ddot\eta=g\cos\alpha\bigg(1-\frac{3\eta}{r_0}\bigg)-g\cos\alpha$$

$$\ddot\eta=-\frac{3g\cos\alpha}{r_0}\,\eta$$

El signo menos indica una fuerza que devuelve la partícula a $r_0$. Es un oscilador armónico:

$$\omega_r=\sqrt{\frac{3g\cos\alpha}{r_0}}$$

**Revolución.** En el círculo $r=r_0$, la ecuación de $r$ da $r_0\dot\varphi_0^2\sin^2\alpha=g\cos\alpha$:

$$\dot\varphi_0=\sqrt{\frac{g\cos\alpha}{r_0\sin^2\alpha}}$$

**Comparación.**

$$\frac{\omega_r}{\dot\varphi_0}=\sqrt3\sin\alpha$$

Son iguales si $\sin\alpha=1/\sqrt3$, $\alpha\approx35°$. En un cono más cerrado la oscilación es más lenta que la revolución.
