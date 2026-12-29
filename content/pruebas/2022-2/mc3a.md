---
title: Esfera maciza que resbala y luego rueda
topics: [cuerpo-rigido]
paper: true
---
# pt
Uma esfera maciça homogênea de massa $m$ e raio $R$ é lançada com velocidade de translação inicial $v_0$ e sem rotação inicial em uma superfície horizontal. O coeficiente de atrito cinético entre a esfera e a superfície é $\mu$. O momento de inércia da esfera em relação a um eixo que passa pelo seu centro de massa é $I=\frac25mR^2$. O tempo transcorrido desde o lançamento inicial até que a esfera comece a rolar sem deslizar é:

- [x] $\dfrac{2v_0}{7g\mu}$
- [ ] $\dfrac{v_0}{7g\mu}$
- [ ] $\dfrac{2v_0}{g\mu}$
- [ ] $\dfrac{7v_0}{2g\mu}$
- [ ] $\dfrac{v_0}{g\mu}$

# es
Una esfera maciza homogénea de masa $m$ y radio $R$ se lanza sobre una superficie horizontal con velocidad de traslación inicial $v_0$ y sin rotación inicial. El coeficiente de fricción cinética entre la esfera y la superficie es $\mu$. El momento de inercia de la esfera respecto de un eje que pasa por su centro de masa es $I=\frac25mR^2$. El tiempo que pasa desde el lanzamiento hasta que la esfera empieza a rodar sin resbalar es:

# pistas
1. Mientras la esfera resbala actúa la fricción cinética, que es constante. Frena la traslación y a la vez produce rotación.
2. Escribe $v(t)$ con la segunda ley y $\omega(t)$ con $\tau=I\dot\omega$.
3. Rodar sin resbalar significa $v=R\omega$. Iguala las dos expresiones y despeja $t$.

# errores

1. En ese instante la esfera todavía resbala: $v=\frac67v_0$ y $\omega R=\frac5{14}v_0$. Es la mitad del tiempo necesario.
2. Es más que $v_0/(\mu g)$, el tiempo que tardaría la fricción en detener la esfera. Rueda sin resbalar mucho antes.
3. Invierte el factor. De $v_0=\frac72\mu gt$ se despeja $t$ dividiendo entre $\frac72$, no multiplicando.
4. Es el tiempo en que la esfera se detendría si nunca girara. La fricción también la hace girar, y basta con que $v$ baje hasta $\omega R$.

# solución
La fricción hace dos cosas a la vez: frena la traslación y acelera la rotación. La esfera deja de resbalar cuando las dos velocidades encajan.

**Fricción.** La superficie es horizontal, así que la normal vale $mg$. Mientras la esfera resbala, la fricción es cinética y constante:

$$f=\mu mg$$

**Traslación.** La fricción apunta en contra de la velocidad. La segunda ley de Newton para el centro de masa da

$$m\dot v=-\mu mg\quad\Rightarrow\quad\dot v=-\mu g$$

$$v(t)=v_0-\mu gt$$

**Rotación.** El peso y la normal pasan por el centro y no hacen torque. La fricción actúa en el punto de contacto, con brazo $R$:

$$I\dot\omega=\mu mgR$$

La esfera parte sin girar, así que $\omega(t)=\mu mgR\,t/I$. Se multiplica por $R$ y se reemplaza $I=\frac25mR^2$:

$$R\,\omega(t)=\frac{\mu mgR^2}{\frac25mR^2}\,t=\frac52\,\mu gt$$

**Condición de rodadura.** El punto de contacto tiene velocidad $v-R\omega$. No resbala cuando vale cero, $v=R\omega$:

$$v_0-\mu gt=\frac52\,\mu gt$$

$$v_0=\left(1+\frac52\right)\mu gt=\frac72\,\mu gt$$

$$t=\frac{2v_0}{7\,\mu g}$$

**Comprobación.** En ese instante $v=\frac57v_0$. Respecto de un punto del piso, el momento angular se conserva: $mv_0R=mvR+I\dfrac vR=\frac75mvR$, y sale la misma velocidad.

**Error común.** $v_0/(\mu g)$ es el tiempo en que la esfera se detendría si nunca girara.

**Un detalle del enunciado.** La prueba imprime dos veces la opción $\dfrac{2v_0}{7g\mu}$ y marca las dos como correctas. Para que haya una sola respuesta, aquí la repetida se cambió por $\dfrac{v_0}{7g\mu}$, que no está en la prueba.
