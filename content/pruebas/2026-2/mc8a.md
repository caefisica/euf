---
title: Proyectil que explota en dos en el punto más alto
topics: [muchas-particulas, newton]
paper: true
---
# pt
Uma partícula de massa $m$ é lançada do solo com velocidade inicial de módulo $v_0$, formando um ângulo $\theta$ com a horizontal. Ao atingir o ponto mais alto de sua trajetória, a partícula explode instantaneamente e se divide em dois fragmentos, de massas $m/3$ e $2m/3$. Imediatamente após a explosão, o fragmento de massa $m/3$ fica momentaneamente em repouso e, em seguida, cai verticalmente, atingindo o solo exatamente abaixo do ponto onde ocorreu a explosão. O fragmento de massa $2m/3$ segue uma nova trajetória parabólica até atingir o solo, como mostrado na figura.

![Trajetória no plano xy. A partícula sai da origem O com velocidade v0 e ângulo theta, e explode no ponto mais alto. O fragmento m/3 cai na vertical. O fragmento 2m/3 cai mais longe, a uma distância horizontal D do outro.](mc8a-explosion.svg)

Determine a distância horizontal $D$ entre os pontos de impacto dos dois fragmentos. Expresse sua resposta em termos de $v_0$, $\theta$ e da aceleração da gravidade $g$. Despreze a resistência do ar e o impulso de forças externas durante a explosão.

- [x] $D=\dfrac{3v_0^2\sen(2\theta)}{4g}$
- [ ] $D=\dfrac{v_0^2\sen(2\theta)}{2g}$
- [ ] $D=\dfrac{3v_0^2\sen(2\theta)}{2g}$
- [ ] $D=\dfrac{v_0^2\sen(2\theta)}{g}$
- [ ] $D=\dfrac{2v_0^2\sen(2\theta)}{3g}$

# es
Una partícula de masa $m$ se lanza desde el suelo con velocidad inicial de módulo $v_0$, que forma un ángulo $\theta$ con la horizontal. Al llegar al punto más alto de su trayectoria, la partícula explota en un instante y se divide en dos fragmentos, de masas $m/3$ y $2m/3$. Justo después de la explosión, el fragmento de masa $m/3$ queda en reposo por un momento y luego cae verticalmente, de modo que llega al suelo exactamente debajo del punto de la explosión. El fragmento de masa $2m/3$ sigue una nueva trayectoria parabólica hasta llegar al suelo, como muestra la figura.

![Trayectoria en el plano xy. La partícula sale del origen O con velocidad v0 y ángulo theta, y explota en el punto más alto. El fragmento m/3 cae en vertical. El fragmento 2m/3 cae más lejos, a una distancia horizontal D del otro.](mc8a-explosion.svg)

Determina la distancia horizontal $D$ entre los puntos de impacto de los dos fragmentos. Expresa tu respuesta en función de $v_0$, $\theta$ y la aceleración de la gravedad $g$. Desprecia la resistencia del aire y el impulso de fuerzas externas durante la explosión.

# pistas
1. ¿Qué velocidad tiene la partícula en el punto más alto?
2. En la explosión se conserva el momento lineal. Un fragmento queda quieto: ¿quién se lleva todo el momento?
3. El tiempo de caída desde el punto más alto es igual al de subida.

# errores
1. Es la distancia que recorrería sin explosión, la mitad del alcance. El fragmento de $2m/3$ sale más rápido, porque se lleva todo el momento.
2. Usa el tiempo de vuelo completo, $2v_0\sen\theta/g$. Desde el punto más alto, la caída dura solo la mitad.
3. Es el alcance completo sin explosión. $D$ se cuenta desde el punto más alto y con la velocidad que tiene el fragmento después de explotar.
4. Ninguna combinación correcta la da: exigiría que el fragmento saliera a $\frac43v_0\cos\theta$, y conservar el momento da $\frac32v_0\cos\theta$.

# solución
Hay dos partes: la explosión, donde se conserva el momento lineal, y la caída, que es un tiro horizontal.

**Velocidad en el punto más alto.** La componente vertical es cero y la horizontal no cambió desde el lanzamiento:

$$v_x=v_0\cos\theta$$

**Explosión.** Las fuerzas externas no tienen tiempo de cambiar el momento. El fragmento de $m/3$ queda en reposo, así que el otro se lleva todo el momento. Si $u$ es su velocidad:

$$m\,v_0\cos\theta=\frac m3\cdot0+\frac{2m}{3}\,u$$

Multiplicamos por $3/(2m)$:

$$u=\frac32\,v_0\cos\theta$$

La velocidad es horizontal, porque el momento total lo era.

**Tiempo de caída.** Subir hasta el punto más alto tomó $t=v_0\sen\theta/g$. Los dos fragmentos salen de ahí sin velocidad vertical y tardan lo mismo en bajar:

$$t=\frac{v_0\sen\theta}{g}$$

**Distancia.** El fragmento de $m/3$ cae justo debajo de la explosión, así que $D$ es lo que avanza el otro:

$$D=u\,t=\frac32\,v_0\cos\theta\cdot\frac{v_0\sen\theta}{g}=\frac{3v_0^2\sen\theta\cos\theta}{2g}$$

Con $\sen\theta\cos\theta=\frac12\sen(2\theta)$:

$$D=\frac{3v_0^2\sen(2\theta)}{4g}$$

**Comprobación.** Los dos fragmentos caen a la vez, y el centro de masas sigue la parábola original. Medido desde el punto más alto, debe caer a medio alcance, $v_0^2\sen(2\theta)/(2g)$. El centro de masas está a $\frac23D$, y $\frac23\cdot\frac34=\frac12$: coincide.
