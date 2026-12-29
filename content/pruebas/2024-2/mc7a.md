---
title: Disco que rueda unido a un resorte
topics: [oscilaciones, cuerpo-rigido]
paper: true
annulled: true
---
# pt
A figura mostra um sistema composto por uma mola de massa desprezível, constante elástica $k$ e comprimento relaxado $L$, com uma das extremidades presa a uma parede fixa e a outra ligada ao centro de um disco homogêneo de massa $M$ e raio $R$. Sabendo que o disco rola sem deslizar sobre uma superfície horizontal rugosa (i.e., sob a ação de atrito estático), determine a frequência angular $\omega_0$ de oscilação do sistema disco-mola no regime de pequenas oscilações ($\Delta x\ll L$). O momento de inércia do disco em relação ao eixo perpendicular a ele que passa por seu centro é $I_{CM}=\frac12MR^2$.

![Uma mola de constante k e comprimento relaxado L liga a parede ao centro O de uma roda apoiada no chão. O centro está deslocado Δx para a direita da posição de equilíbrio, e a roda gira no sentido anti-horário.](mc7a-resorte.svg)

- [x] $\omega_0=\sqrt{\dfrac23\,\dfrac kM}$
- [ ] $\omega_0=\sqrt{\dfrac kM}$
- [ ] $\omega_0=\sqrt{\dfrac32\,\dfrac kM}$
- [ ] $\omega_0=\sqrt{\dfrac13\,\dfrac kM}$
- [ ] $\omega_0=\sqrt{2\dfrac kM}$

# es
La figura muestra un sistema formado por un resorte de masa despreciable, constante elástica $k$ y longitud natural $L$, con un extremo fijo a una pared y el otro unido al centro de un disco homogéneo de masa $M$ y radio $R$. El disco rueda sin resbalar sobre una superficie horizontal rugosa (es decir, con fricción estática). Halla la frecuencia angular $\omega_0$ de oscilación del sistema disco-resorte en el régimen de pequeñas oscilaciones ($\Delta x\ll L$). El momento de inercia del disco respecto al eje perpendicular a él que pasa por su centro es $I_{CM}=\frac12MR^2$.

![Un resorte de constante k y longitud natural L une la pared con el centro O de una rueda apoyada en el piso. El centro está desplazado Δx a la derecha de la posición de equilibrio, y la rueda gira en sentido antihorario.](mc7a-resorte.svg)

# pistas
1. La fricción estática no hace trabajo, así que la energía mecánica se conserva.
2. La energía cinética tiene dos partes: la traslación del centro y el giro. Rodar sin resbalar las une con $\dot x=R\omega$.
3. Escribe la energía como $\frac12M_{\text{ef}}\,\dot x^2+\frac12kx^2$ y compárala con la de una masa en un resorte.

# errores

1. Es la frecuencia de un bloque que desliza sin fricción. Le falta la energía de rotación del disco.
2. Invierte la fracción. La rotación agrega inercia, así que la frecuencia tiene que ser menor que $\sqrt{k/M}$.
3. Olvida el $\frac12$ de la energía cinética: toma $\frac32M\dot x^2$ donde va $\frac34M\dot x^2$.
4. Solo cuenta la rotación, con inercia $\frac12M$. El centro del disco también se traslada.

# solución
Se escribe la energía con una sola coordenada y se compara con la de una masa unida a un resorte.

**Rodadura.** Sea $x$ el estiramiento del resorte, que es también lo que avanza el centro. Rodar sin resbalar quiere decir que el punto de contacto está en reposo. Eso da $\omega=\dot x/R$, donde $\omega$ es la velocidad de giro.

**Energía cinética.** Se suman la traslación del centro y el giro alrededor de él, $\frac12I_{CM}\omega^2$:

$$K=\frac12M\dot x^2+\frac12\left(\frac12MR^2\right)\frac{\dot x^2}{R^2}$$

El radio se cancela, y $1+\frac12=\frac32$:

$$K=\frac12\left(\frac32M\right)\dot x^2$$

**Energía total.** La fricción estática actúa sobre un punto en reposo y no hace trabajo, así que la energía se conserva:

$$E=\frac12\left(\frac32M\right)\dot x^2+\frac12kx^2$$

**Frecuencia.** La derivada de $E$ en el tiempo es cero:

$$\dot E=\frac32M\dot x\ddot x+kx\dot x=0$$

$$\ddot x=-\frac{2k}{3M}\,x$$

Es un oscilador armónico, $\ddot x=-\omega_0^2x$:

$$\omega_0=\sqrt{\frac23\,\frac kM}$$

**Comprobación.** La frecuencia es menor que $\sqrt{k/M}$, la de un bloque que se desliza sin fricción. Es lo esperado: el resorte también tiene que hacer girar el cuerpo.

**Error común.** Si inviertes la fracción al despejar, la frecuencia sale mayor que $\sqrt{k/M}$.

**Un detalle del enunciado.** Esta pregunta fue anulada junto con su gemela, la de la esfera, que traía un dato equivocado. En esta los datos son correctos y la respuesta oficial vale.
