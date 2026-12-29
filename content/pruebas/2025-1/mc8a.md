---
title: Dos discos que chocan y quedan pegados
topics: [cuerpo-rigido, muchas-particulas]
paper: true
---
# pt
Um disco homogêneo de massa $M$ e raio $R$ desloca-se sobre uma superfície horizontal sem atrito com velocidade de módulo $V_0$. Durante seu movimento, ele colide tangencialmente com a periferia de outro disco idêntico, inicialmente em repouso. Devido à natureza do material dos discos, eles permanecem unidos após o contato, passando a girar em torno do centro de massa (CM) do sistema formado pelos dois objetos; o símbolo "×" na figura representa o CM do sistema. Note que, além do movimento de rotação, há um movimento de translação com velocidade $V$. Determine o módulo da velocidade de rotação $\omega$ após a colisão. Considere que o momento de inércia de um disco homogêneo girando em torno de seu eixo de simetria é $I_{CM}=\tfrac12MR^2$.

![À esquerda, um disco com velocidade V0 passa rente à borda de outro disco parado. À direita, os dois discos unidos giram com velocidade angular ω em torno do ponto de contato, que avança com velocidade V.](choque.svg)

- [x] $\omega=\dfrac13\dfrac{V_0}{R}$
- [ ] $\omega=\dfrac16\dfrac{V_0}{R}$
- [ ] $\omega=\dfrac23\dfrac{V_0}{R}$
- [ ] $\omega=\dfrac12\dfrac{V_0}{R}$
- [ ] $\omega=\dfrac35\dfrac{V_0}{R}$

# es
Un disco homogéneo de masa $M$ y radio $R$ se desplaza sobre una superficie horizontal sin fricción con velocidad de módulo $V_0$. Durante su movimiento choca tangencialmente con la periferia de otro disco idéntico, inicialmente en reposo. Por la naturaleza del material, los discos quedan unidos después del contacto y pasan a girar alrededor del centro de masa (CM) del sistema formado por los dos; el símbolo "×" de la figura representa el CM del sistema. Observa que, además de la rotación, hay un movimiento de traslación con velocidad $V$. Determina el módulo de la velocidad de rotación $\omega$ después del choque. El momento de inercia de un disco homogéneo que gira alrededor de su eje de simetría es $I_{CM}=\tfrac12MR^2$.

![A la izquierda, un disco con velocidad V0 pasa rozando el borde de otro disco en reposo. A la derecha, los dos discos unidos giran con velocidad angular ω alrededor del punto de contacto, que avanza con velocidad V.](choque.svg)

# pistas
1. No hay fuerzas externas en el plano. Se conservan el momento lineal y el momento angular, pero no la energía.
2. Calcula el momento angular respecto del CM del sistema. En ese marco, cada disco se mueve con velocidad $V_0/2$ y pasa a una distancia $R$ del CM.
3. El momento de inercia final es el de los dos discos alrededor del punto de contacto: usa el teorema de los ejes paralelos.

# errores

1. Cuenta solo la mitad del momento angular. Visto desde el CM, cada disco se mueve con $V_0/2$, y los dos aportan: $2\cdot M\frac{V_0}2R=MV_0R$.
2. Cuenta un solo disco en el momento de inercia, $\frac32MR^2$. Giran los dos juntos: $3MR^2$.
3. Usa $I=2MR^2$, como si toda la masa de cada disco estuviera en su centro. Falta el $\frac12MR^2$ propio de cada uno.
4. Exigiría $I=\frac53MR^2$. El de los dos discos respecto del CM es $3MR^2$.

# solución
La superficie no tiene fricción, y las fuerzas entre los discos son internas. No hay torque externo, y el momento angular respecto del CM se conserva. La energía no, porque los discos quedan pegados.

**Antes del choque.** Las masas son iguales, así que el CM está a mitad de camino entre los centros y se mueve con

$$V=\frac{MV_0+0}{2M}=\frac{V_0}2$$

Respecto del CM, el disco que llega va con $V_0-\frac{V_0}2=\frac{V_0}2$, y el otro con $0-\frac{V_0}2=-\frac{V_0}2$. En el contacto los centros están separados $2R$, y cada disco va sobre una recta que pasa a distancia $R$ del CM. Los dos giran en el mismo sentido alrededor de él, y sus momentos angulares se suman:

$$L=2\cdot M\frac{V_0}2R=MV_0R$$

**Después del choque.** Los dos discos giran como un solo cuerpo alrededor del CM, que es el punto de contacto. El centro de cada disco está a una distancia $R$ de ese eje. Por el teorema de los ejes paralelos, a cada $I_{CM}$ se le suma $MR^2$:

$$I=2\left(\frac12MR^2+MR^2\right)=3MR^2$$

**Conservación del momento angular.** De $L=I\omega$ sale

$$\omega=\frac{MV_0R}{3MR^2}=\frac13\frac{V_0}{R}$$

**Error común.** Contar un solo disco en $I$ duplica el resultado, y ese valor está entre las alternativas.
