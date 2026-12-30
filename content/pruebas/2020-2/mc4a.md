---
title: Péndulo que golpea un bloque con fricción
topics: [newton, muchas-particulas]
paper: true
---
# pt
Uma bola de aço de massa $m$ presa a uma corda inextensível, de massa desprezível e comprimento $L$, é largada quando a corda está na horizontal, como na figura abaixo. Na parte mais baixa da trajetória, a bola atinge um bloco de massa $2m$, inicialmente em repouso sobre uma superfície horizontal, sendo que o coeficiente de atrito cinético entre o bloco e a superfície é $\mu_c$.

![A bola m sai do repouso com a corda L na horizontal, à esquerda do ponto de suspensão. Descreve um quarto de circunferência e chega, no ponto mais baixo, ao bloco 2m, que está em repouso sobre o piso.](pendulo.svg)

Supondo que a colisão da bola de aço e do bloco é elástica, qual é a distância percorrida pelo bloco após a colisão em termos da massa $m$, do comprimento $L$, da aceleração da gravidade $g$ e do coeficiente de atrito cinético $\mu_c$? Suponha também que haja apenas uma colisão entre a bola de aço e o bloco.

- [x] $\dfrac{4L}{9\mu_c}$
- [ ] $\dfrac{2L}{3\mu_c}$
- [ ] $\dfrac{4L}{9}$
- [ ] $\dfrac{L}{9\mu_c}$
- [ ] $\dfrac{L}{\mu_c}$

# es
Una bola de acero de masa $m$, sujeta a una cuerda inextensible de masa despreciable y longitud $L$, se suelta cuando la cuerda está horizontal, como en la figura. En la parte más baja de la trayectoria, la bola golpea un bloque de masa $2m$ que estaba en reposo sobre una superficie horizontal. El coeficiente de fricción cinética entre el bloque y la superficie es $\mu_c$.

![La bola m sale del reposo con la cuerda L horizontal, a la izquierda del punto de suspensión. Describe un cuarto de circunferencia y llega, en el punto más bajo, al bloque 2m, que está en reposo sobre el piso.](pendulo.svg)

Si el choque entre la bola de acero y el bloque es elástico, ¿qué distancia recorre el bloque después del choque, en términos de la masa $m$, la longitud $L$, la aceleración de la gravedad $g$ y el coeficiente de fricción cinética $\mu_c$? Supón también que hay un solo choque entre la bola y el bloque.

# pistas
1. Hay tres etapas, y en cada una vale una ley distinta: la bajada, el choque y el frenado.
2. En la bajada se conserva la energía mecánica. En el choque elástico se conservan el momento y la energía cinética.
3. En el frenado, el trabajo de la fricción consume toda la energía cinética del bloque.

# errores

1. Olvida elevar al cuadrado el $\frac23$. El bloque sale con $\frac23v$, y la distancia va con la velocidad al cuadrado.
2. Falta $\mu_c$. Sin fricción el bloque no se detendría, así que la distancia debe crecer cuando $\mu_c$ baja.
3. Corresponde a un choque en que los cuerpos quedan unidos, con velocidad $\frac v3$. En el choque elástico el bloque sale con $\frac23v$.
4. Supone que el bloque sale con la velocidad de la bola, $v=\sqrt{2gL}$. Eso solo pasa si las masas son iguales.

# solución
El movimiento tiene tres etapas, y cada una se resuelve con una idea distinta.

**1. La bola baja.** La tensión es perpendicular a la velocidad y no hace trabajo, así que se conserva la energía. La bola baja una altura $L$ desde el reposo:

$$mgL=\frac12mv^2\quad\Rightarrow\quad v^2=2gL$$

**2. El choque.** Es muy breve, y la fricción no alcanza a cambiar el momento horizontal. Sean $u$ la velocidad de la bola y $V$ la del bloque después del choque:

$$mv=mu+2mV\quad\Rightarrow\quad v=u+2V$$

En un choque elástico la velocidad relativa se invierte. El bloque estaba quieto, así que

$$V-u=v$$

Al sumar las dos ecuaciones se cancela $u$:

$$3V=2v\quad\Rightarrow\quad V=\frac23v$$

**3. El bloque frena.** La normal es su peso, $2mg$, y la fricción vale $\mu_c(2m)g$. El trabajo de la fricción consume toda la energía cinética:

$$\mu_c(2m)g\,d=\frac12(2m)V^2\quad\Rightarrow\quad d=\frac{V^2}{2\mu_cg}$$

Con $V^2=\frac49v^2=\frac49(2gL)$:

$$d=\frac1{2\mu_cg}\cdot\frac{8gL}9=\frac{4L}{9\mu_c}$$

**Comprobación.** La bola rebota con $u=v-2V=-\frac v3$. La energía después del choque es

$$\frac12m\frac{v^2}9+\frac12(2m)\frac{4v^2}9=\frac12mv^2\left(\frac19+\frac89\right)$$

Es la misma de antes, como pide un choque elástico.

**Error común.** Igualar $mgL$ al trabajo de la fricción. Eso supone que toda la energía pasa al bloque, pero la bola se queda con una novena parte.
