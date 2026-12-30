---
title: Esfera maciza que cae girando sobre una mesa
topics: [cuerpo-rigido]
paper: true
---
# pt
Uma esfera maciça de raio $R$ e massa $M$ que está girando com velocidade angular $\omega$ em torno de um eixo que passa pelo seu centro cai verticalmente e colide de forma totalmente inelástica com a superfície de uma mesa. Considere que quaisquer deformações da mesa e da esfera devido a esta colisão sejam desprezíveis. Suponha que o eixo de rotação é paralelo à mesa e a esfera tem um coeficiente de atrito cinético $\mu$ com a superfície da mesa. Por certo período inicial, a esfera desliza e rola sobre a superfície, e após um tempo $t$ ela passa a rolar sem deslizar. Dado que o momento de inércia de uma esfera maciça é de $\frac{2}{5}MR^2$ para rotações em relação a eixos passando pelo seu centro, o valor de $t$ é:

Nota: considere a colisão com a superfície da mesa como sendo *completamente* inelástica.

- [x] $\dfrac{2\omega_0R}{7\mu g}$
- [ ] $\dfrac{2\omega_0R}{\mu g}$
- [ ] $\dfrac{2\omega_0R}{5\mu g}$
- [ ] $\dfrac{\omega_0R}{\mu g}$
- [ ] $\dfrac{\omega_0R}{5\mu g}$

# es
Una esfera maciza de radio $R$ y masa $M$, que gira con velocidad angular $\omega$ alrededor de un eje que pasa por su centro, cae verticalmente y choca de forma totalmente inelástica con la superficie de una mesa. Considera despreciable cualquier deformación de la mesa y de la esfera por el choque. Supón que el eje de rotación es paralelo a la mesa y que la esfera tiene un coeficiente de fricción cinética $\mu$ con la superficie de la mesa. Durante cierto tiempo inicial la esfera desliza y rueda sobre la superficie, y después de un tiempo $t$ pasa a rodar sin deslizar. El momento de inercia de una esfera maciza es $\frac{2}{5}MR^2$ para rotaciones alrededor de ejes que pasan por su centro. El valor de $t$ es:

Nota: considera que el choque con la superficie de la mesa es *completamente* inelástico.

# pistas
1. Justo después del choque la esfera no avanza, solo gira. ¿Hacia dónde empuja la fricción al punto de contacto que resbala?
2. La misma fuerza $\mu Mg$ hace dos cosas: acelera el centro y frena el giro. Escribe $v(t)$ y $\omega(t)$.
3. La esfera deja de deslizar cuando $v=\omega R$.

# errores

1. Es demasiado tarde. Solo con el frenado del giro, $\omega$ ya llegaría a cero en $\frac{2\omega_0R}{5\mu g}$, y la esfera deja de deslizar antes.
2. Busca cuándo se detiene el giro, sin contar que el centro avanza. La esfera rueda cuando $v=\omega R$, no cuando $\omega=0$.
3. Espera a que el centro alcance $v=\omega_0R$, como si el giro no frenara. La fricción acelera el centro y a la vez reduce $\omega$.
4. En ese instante $v=\frac15\omega_0R$ y $\omega R=\frac12\omega_0R$. La esfera todavía desliza.

# solución
Se llama $\omega_0$ a la velocidad angular inicial, como en las opciones (el enunciado la escribe $\omega$).

**Justo después del choque.** El choque es totalmente inelástico: la esfera no rebota y se queda sobre la mesa. Caía en vertical, así que su centro no tiene velocidad horizontal: $v(0)=0$ y $\omega(0)=\omega_0$. El punto de contacto resbala con rapidez $\omega_0R$.

**Las fuerzas.** La esfera ya no se mueve en vertical, así que la normal es $N=Mg$. Mientras desliza, la fricción es cinética y vale $f=\mu N=\mu Mg$. Se opone al resbalamiento del punto de contacto. Por eso empuja el centro hacia adelante y frena el giro.

**El centro.** La segunda ley de Newton da una aceleración constante:

$$Ma=\mu Mg,\qquad a=\mu g$$

$$v(t)=\mu gt$$

**El giro.** Respecto del centro, solo la fricción tiene torque, con brazo $R$. El peso y la normal pasan por el centro.

$$I\frac{\dd\omega}{\dd t}=-\mu MgR$$

Con $I=\frac{2}{5}MR^2$:

$$\frac{\dd\omega}{\dd t}=-\frac{\mu MgR}{\frac{2}{5}MR^2}=-\frac{5\mu g}{2R}$$

$$\omega(t)=\omega_0-\frac{5\mu g}{2R}\,t$$

**Cuándo deja de deslizar.** Rodar sin deslizar significa que el punto de contacto está quieto, $v=\omega R$:

$$\mu gt=\omega_0R-\frac{5}{2}\mu gt$$

$$\left(1+\frac{5}{2}\right)\mu gt=\frac{7}{2}\mu gt=\omega_0R$$

$$t=\frac{2\omega_0R}{7\mu g}$$

**Comprobación.** Respecto de un punto de la mesa, la fricción no tiene torque y el momento angular se conserva: $I\omega_0=I\omega+MvR$. Con $v=\omega R$ da $v=\frac{2}{7}\omega_0R$. Es justo $\mu gt$ con el tiempo hallado.

**Error común.** Usar solo el frenado del giro y buscar cuándo $\omega=0$. Sale $\frac{2\omega_0R}{5\mu g}$, pero la esfera deja de deslizar antes, porque el centro ya avanza.

**Un detalle del enunciado.** Durante el choque la normal es muy grande y la fricción también da un impulso. El enunciado no dice con qué rapidez cae la esfera, así que ese efecto se desprecia y se cuenta el tiempo desde que la esfera queda apoyada.
