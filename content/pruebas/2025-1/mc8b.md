---
title: Dos esferas que chocan y quedan pegadas
topics: [cuerpo-rigido, muchas-particulas]
paper: true
---
# pt
Uma esfera homogênea de massa $M$ e raio $R$ desliza (sem rolamento) sobre uma superfície horizontal sem atrito com velocidade de módulo $V_0$. Durante seu movimento, ela colide tangencialmente com a periferia de outra esfera idêntica, inicialmente em repouso. Devido à natureza do material das esferas, elas permanecem unidas após o contato, passando a girar em torno do centro de massa (CM) do sistema formado pelos dois objetos; o símbolo "×" na figura representa o CM do sistema. Note que, além do movimento de rotação, há um movimento de translação com velocidade $V$. Determine o módulo da velocidade de rotação $\omega$ após a colisão. Considere que o momento de inércia de uma esfera maciça em torno de seu eixo de simetria é $I_{CM}=\tfrac25MR^2$.

![À esquerda, uma esfera com velocidade V0 passa rente à borda de outra esfera parada. À direita, as duas esferas unidas giram com velocidade angular ω em torno do ponto de contato, que avança com velocidade V.](choque.svg)

- [x] $\omega=\dfrac5{14}\dfrac{V_0}{R}$
- [ ] $\omega=\dfrac57\dfrac{V_0}{R}$
- [ ] $\omega=\dfrac25\dfrac{V_0}{R}$
- [ ] $\omega=\dfrac9{14}\dfrac{V_0}{R}$
- [ ] $\omega=\dfrac27\dfrac{V_0}{R}$

# es
Una esfera homogénea de masa $M$ y radio $R$ se desliza (sin rodar) sobre una superficie horizontal sin fricción con velocidad de módulo $V_0$. Durante su movimiento choca tangencialmente con la periferia de otra esfera idéntica, inicialmente en reposo. Por la naturaleza del material, las esferas quedan unidas después del contacto y pasan a girar alrededor del centro de masa (CM) del sistema formado por las dos; el símbolo "×" de la figura representa el CM del sistema. Observa que, además de la rotación, hay un movimiento de traslación con velocidad $V$. Determina el módulo de la velocidad de rotación $\omega$ después del choque. El momento de inercia de una esfera maciza alrededor de su eje de simetría es $I_{CM}=\tfrac25MR^2$.

![A la izquierda, una esfera con velocidad V0 pasa rozando el borde de otra esfera en reposo. A la derecha, las dos esferas unidas giran con velocidad angular ω alrededor del punto de contacto, que avanza con velocidad V.](choque.svg)

# pistas
1. No hay fuerzas externas en el plano. Se conservan el momento lineal y el momento angular, pero no la energía.
2. Respecto del CM del sistema, cada esfera se mueve con velocidad $V_0/2$ sobre una recta que pasa a una distancia $R$.
3. Para el momento de inercia final, traslada el eje de cada esfera desde su centro hasta el punto de contacto.

# errores

1. Cuenta una sola esfera en el momento de inercia, $\frac75MR^2$. Giran las dos juntas: $\frac{14}5MR^2$.
2. Exigiría $I=\frac52MR^2$. El de las dos esferas respecto del CM es $\frac{14}5MR^2$. El $\frac25$ es el coeficiente de una esfera que gira sobre su propio eje.
3. Exigiría $I=\frac{14}9MR^2$, menos que los $2MR^2$ que ya aportan los centros de las dos esferas.
4. Exigiría $I=\frac72MR^2$. El de las dos esferas respecto del CM es $2\left(\frac25+1\right)MR^2=\frac{14}5MR^2$.

# solución
La superficie no tiene fricción, y las fuerzas entre las esferas son internas. No hay torque externo, y el momento angular respecto del CM se conserva. La energía no, porque las esferas quedan pegadas.

**Antes del choque.** Las masas son iguales, así que el CM está a mitad de camino entre los centros y se mueve con

$$V=\frac{MV_0+0}{2M}=\frac{V_0}2$$

Respecto del CM, la esfera que llega va con $V_0-\frac{V_0}2=\frac{V_0}2$, y la otra con $0-\frac{V_0}2=-\frac{V_0}2$. En el contacto los centros están separados $2R$, y cada esfera va sobre una recta que pasa a distancia $R$ del CM. Las dos giran en el mismo sentido alrededor de él, y sus momentos angulares se suman:

$$L=2\cdot M\frac{V_0}2R=MV_0R$$

**Después del choque.** Las dos giran como un solo cuerpo alrededor del CM, que es el punto de contacto. El centro de cada esfera está a una distancia $R$ de ese eje. Por el teorema de los ejes paralelos, a cada $I_{CM}$ se le suma $MR^2$:

$$I=2\left(\frac25MR^2+MR^2\right)=\frac{14}5MR^2$$

**Conservación del momento angular.** De $L=I\omega$ sale

$$\omega=\frac{MV_0R}{\frac{14}5MR^2}=\frac5{14}\frac{V_0}{R}$$

**Error común.** Olvidar una de las dos esferas en $I$ duplica el resultado, y ese valor está entre las alternativas.
