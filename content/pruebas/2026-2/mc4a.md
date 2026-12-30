---
title: Partícula sobre un paraboloide de revolución
topics: [lagrange]
paper: true
---
# pt
Uma partícula de massa $m$ move-se sem atrito sob a ação da gravidade $\mathbf g=-g\hat z$ sobre a superfície de um parabolóide de revolução descrito por $z(r)=\alpha r^2$, onde $r$ é a distância ao eixo $z$ e $\alpha>0$ é uma constante (vide figura).

![Paraboloide que se abre para cima, com o vértice na origem dos eixos x, y e z. A partícula de massa m está sobre a superfície, a uma distância r do eixo z. O ângulo theta é medido no plano xy a partir do eixo x. A gravidade g aponta para baixo.](mc4a-paraboloide.svg)

Utilizando coordenadas cilíndricas $(r,\theta,z)$, considere as seguintes afirmações sobre o sistema:

I\. A lagrangiana do sistema em função das coordenadas generalizadas, $r$ e $\theta$, e de suas respectivas velocidades, $\dot r$ e $\dot\theta$, é dada por $L=\tfrac12m\big(1+4\alpha^2r^2\big)\dot r^2\allowbreak+\tfrac12mr^2\dot\theta^2\allowbreak-mg\alpha r^2$.

II\. Como a coordenada $\theta$ é cíclica, o momento angular conjugado $p_\theta=mr^2\dot\theta$ é uma constante de movimento.

III\. O potencial efetivo associado ao movimento radial da partícula é $V_{\text{eff}}=\dfrac{p_\theta^2}{2mr^2}+mg\alpha r^2$.

Assinale a alternativa correta.

- [x] Todas as afirmações são corretas.
- [ ] Apenas a afirmação I é correta.
- [ ] Apenas a afirmação II é correta.
- [ ] Apenas as afirmações I e II são corretas.
- [ ] Apenas as afirmações I e III são corretas.

# es
Una partícula de masa $m$ se mueve sin rozamiento bajo la acción de la gravedad $\mathbf g=-g\hat z$ sobre la superficie de un paraboloide de revolución descrito por $z(r)=\alpha r^2$, donde $r$ es la distancia al eje $z$ y $\alpha>0$ es una constante (ver la figura).

![Paraboloide que se abre hacia arriba, con el vértice en el origen de los ejes x, y y z. La partícula de masa m está sobre la superficie, a una distancia r del eje z. El ángulo theta se mide en el plano xy desde el eje x. La gravedad g apunta hacia abajo.](mc4a-paraboloide.svg)

Con coordenadas cilíndricas $(r,\theta,z)$, considera las siguientes afirmaciones sobre el sistema:

I\. La lagrangiana del sistema en función de las coordenadas generalizadas, $r$ y $\theta$, y de sus respectivas velocidades, $\dot r$ y $\dot\theta$, es $L=\tfrac12m\big(1+4\alpha^2r^2\big)\dot r^2\allowbreak+\tfrac12mr^2\dot\theta^2\allowbreak-mg\alpha r^2$.

II\. Como la coordenada $\theta$ es cíclica, el momento angular conjugado $p_\theta=mr^2\dot\theta$ es una constante de movimiento.

III\. El potencial efectivo asociado al movimiento radial de la partícula es $V_{\text{eff}}=\dfrac{p_\theta^2}{2mr^2}+mg\alpha r^2$.

Marca la alternativa correcta.

- [x] Todas las afirmaciones son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. Escribe la energía cinética en coordenadas cilíndricas. ¿Cuánto vale $\dot z$ si $z=\alpha r^2$?
2. Una coordenada es cíclica cuando no aparece en $L$, aunque aparezca su velocidad.
3. Para el potencial efectivo, escribe la energía y reemplaza $\dot\theta$ por $p_\theta/(mr^2)$.

# errores
1. Acepta la lagrangiana, pero no lo que sale de ella. $\theta$ no aparece en $L$, así que $p_\theta$ se conserva, y con $p_\theta$ se construye el potencial efectivo.
2. Descarta la lagrangiana, quizá por el factor $1+4\alpha^2r^2$. Ese factor es correcto: viene de $\dot z=2\alpha r\dot r$.
3. Descarta el potencial efectivo. Que la masa radial dependa de $r$ no lo cambia: $V_{\text{eff}}$ reúne los términos de la energía que no llevan $\dot r$.
4. Descarta la conservación de $p_\theta$, pero III la necesita: el potencial efectivo solo tiene sentido si $p_\theta$ es constante.

# solución
La partícula tiene dos grados de libertad, $r$ y $\theta$, porque la superficie fija $z=\alpha r^2$. Escribimos la lagrangiana $L=T-V$ y leemos en ella lo demás.

**Lagrangiana (I).** En coordenadas cilíndricas, la energía cinética es

$$T=\tfrac12m\big(\dot r^2+r^2\dot\theta^2+\dot z^2\big)$$

La condición $z=\alpha r^2$ da, por la regla de la cadena,

$$\dot z=2\alpha r\dot r\quad\Rightarrow\quad \dot z^2=4\alpha^2r^2\dot r^2$$

Al reunir los dos términos con $\dot r^2$:

$$T=\tfrac12m\big(1+4\alpha^2r^2\big)\dot r^2+\tfrac12mr^2\dot\theta^2$$

La energía potencial es $V=mgz=mg\alpha r^2$. Entonces

$$L=\tfrac12m\big(1+4\alpha^2r^2\big)\dot r^2\allowbreak+\tfrac12mr^2\dot\theta^2\allowbreak-mg\alpha r^2$$

La afirmación I es **verdadera**.

**Momento conjugado (II).** En $L$ aparece $\dot\theta$ pero no $\theta$. La ecuación de Lagrange para $\theta$ dice

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot\theta}=\frac{\partial L}{\partial\theta}=0$$

La cantidad que se conserva es

$$p_\theta=\frac{\partial L}{\partial\dot\theta}=mr^2\dot\theta$$

La afirmación II es **verdadera**.

**Potencial efectivo (III).** La energía $E=T+V$ también se conserva. De la expresión de $p_\theta$, $\dot\theta=p_\theta/(mr^2)$, y el término angular queda

$$\tfrac12mr^2\dot\theta^2=\tfrac12mr^2\,\frac{p_\theta^2}{m^2r^4}=\frac{p_\theta^2}{2mr^2}$$

La energía depende entonces solo de $r$ y $\dot r$:

$$E=\tfrac12m\big(1+4\alpha^2r^2\big)\dot r^2+\underbrace{\frac{p_\theta^2}{2mr^2}+mg\alpha r^2}_{V_{\text{eff}}(r)}$$

La afirmación III es **verdadera**. Las tres son correctas.

**Comprobación.** El mínimo de $V_{\text{eff}}$ da la órbita circular: $p_\theta^2/(mr^3)=2mg\alpha r$, o sea $\dot\theta^2=2g\alpha$. Es lo mismo que pide la segunda ley de Newton: la pendiente de la superficie es $2\alpha r$, y la normal da una fuerza horizontal $mg\cdot2\alpha r=mr\dot\theta^2$.

**Error común.** Al buscar el potencial efectivo, reemplazar $\dot\theta$ en $L$ en lugar de hacerlo en la energía cambia el signo del término con $p_\theta^2$.
