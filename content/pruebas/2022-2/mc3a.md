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

# solución
Mientras la esfera resbala, la fricción vale $\mu mg$ y es constante. Frena el centro de masa:

$$v(t)=v_0-\mu gt$$

El torque de la fricción respecto del centro es $\mu mgR$ y hace girar la esfera desde el reposo:

$$I\dot\omega=\mu mgR$$

$$R\,\omega(t)=\frac{\mu mgR^2}{I}\,t=\frac52\,\mu gt$$

La esfera rueda sin resbalar cuando $v=R\omega$:

$$v_0-\mu gt=\frac52\,\mu gt$$

$$t=\frac{2v_0}{7\,\mu g}$$

**Comprobación.** En ese instante $v=\frac57v_0$. Respecto de un punto del piso, el momento angular se conserva: $mv_0R=mvR+I\dfrac vR=\frac75mvR$, y sale la misma velocidad.

**Error común.** $v_0/(\mu g)$ es el tiempo en que la esfera se detendría si nunca girara.

**Un detalle del enunciado.** La prueba imprime dos veces la opción $\dfrac{2v_0}{7g\mu}$ y marca las dos como correctas. Para que haya una sola respuesta, aquí la repetida se cambió por $\dfrac{v_0}{7g\mu}$, que no está en la prueba.
