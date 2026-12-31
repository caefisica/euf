---
title: Anillo y disco que ruedan por un plano inclinado
topics: [cuerpo-rigido]
---

# pt

Considere um corpo de massa $M$ de seção transversal circular de raio $R$ que rola sem deslizamento sobre um plano que possui um ângulo de inclinação $\theta$ em relação à horizontal, conforme mostra a figura abaixo. O coeficiente de atrito estático entre o corpo e o plano é $\mu_e$. O momento de inércia do corpo em relação a um eixo passando pelo ponto $O$ é $I$ e a aceleração da gravidade é $g$.

![Corpo circular de centro O e raio R sobre um plano de altura h e inclinação θ. O eixo x desce ao longo do plano e o eixo y é perpendicular a ele](mc1-plano.svg)

(a) Desenhe o diagrama de forças para o corpo. Escreva a equação que relaciona a velocidade angular, $\dot\varphi$, de rolamento do corpo e a velocidade de translação, $\dot x$, que caracteriza um rolamento sem deslizamento.

(b) Determine a aceleração $\ddot x$, associada à translação do corpo ao longo do plano inclinado, em termos dos parâmetros que constam no enunciado.

(c) Assuma que o corpo inicia o seu movimento a partir do repouso na origem do sistema de coordenadas cartesianas indicado na figura. Calcule a energia mecânica no início e no final do movimento. A energia mecânica do sistema é conservada?

(d) Calcule o momento de inércia $I$ considerando que o corpo seja (i) um anel e (ii) um disco. Assuma que as massas dos corpos estão uniformemente distribuídas. Suponha agora que o ângulo $\theta$ possa ser variado. A partir de qual $\theta$ cessa o movimento de rolamento puro e o corpo começa a deslizar, nos casos (i) e (ii) acima? Deixe a resposta em termos de $\mu_e$.

# es

Considera un cuerpo de masa $M$ de sección transversal circular de radio $R$ que rueda sin deslizar sobre un plano con un ángulo de inclinación $\theta$ respecto a la horizontal, como muestra la figura. El coeficiente de roce estático entre el cuerpo y el plano es $\mu_e$. El momento de inercia del cuerpo respecto a un eje que pasa por el punto $O$ es $I$ y la aceleración de la gravedad es $g$.

![Cuerpo circular de centro O y radio R sobre un plano de altura h e inclinación θ. El eje x baja a lo largo del plano y el eje y es perpendicular a él](mc1-plano.svg)

(a) Dibuja el diagrama de fuerzas del cuerpo. Escribe la ecuación que relaciona la velocidad angular, $\dot\varphi$, con la que rueda el cuerpo y la velocidad de traslación, $\dot x$, que caracteriza la rodadura sin deslizamiento.

(b) Determina la aceleración $\ddot x$ de la traslación del cuerpo a lo largo del plano inclinado, en términos de los parámetros del enunciado.

(c) Supón que el cuerpo empieza a moverse desde el reposo en el origen del sistema de coordenadas cartesianas indicado en la figura. Calcula la energía mecánica al inicio y al final del movimiento. ¿Se conserva la energía mecánica del sistema?

(d) Calcula el momento de inercia $I$ si el cuerpo es (i) un anillo y (ii) un disco. Supón que las masas de los cuerpos están distribuidas uniformemente. Supón ahora que el ángulo $\theta$ se puede variar. ¿A partir de qué $\theta$ termina la rodadura pura y el cuerpo empieza a deslizar, en los casos (i) y (ii)? Deja la respuesta en términos de $\mu_e$.

# pistas

(a) Son tres fuerzas. ¿Hacia dónde debe apuntar el roce para que el cuerpo gire al bajar?

(b) Una ecuación para la traslación y otra para la rotación. La condición de (a) las une.

(c) ¿Trabaja el roce si el punto de contacto está en reposo?

(d) Despeja la fuerza de roce de (b) y compárala con $\mu_eN$.

# resultados

(a) $\dot x=R\dot\varphi$. Tu diagrama debe mostrar:

- el peso $Mg$, vertical, desde el centro
- la normal $N$, perpendicular al plano, en el contacto
- el roce $f$, plano arriba, en el contacto

(b) $\ddot x=\dfrac{g\sin\theta}{1+I/MR^2}$

(c) $Mgh$ al inicio y al final, medida desde la base del plano. Sí se conserva.

(d) Anillo: $I=MR^2$, desliza desde $\tan\theta=2\mu_e$

Disco: $I=\dfrac12MR^2$, desliza desde $\tan\theta=3\mu_e$

# solución

(a) **Fuerzas.**

![El peso Mg baja desde el centro, la normal N sale del contacto perpendicular al plano y el roce f apunta plano arriba](mc1-fuerzas.svg)

El peso y la normal no tienen torque respecto a $O$. El roce es la única fuerza que hace girar el cuerpo, y por eso apunta plano arriba.

**Rodadura.** El punto de contacto está en reposo. Su velocidad es la del centro menos la de rotación:

$$\dot x-R\dot\varphi=0\;\Rightarrow\;\dot x=R\dot\varphi$$

(b) **Traslación a lo largo de $x$.**

$$M\ddot x=Mg\sin\theta-f$$

**Rotación respecto a $O$.**

$$I\ddot\varphi=fR$$

Con $\ddot\varphi=\ddot x/R$ sale $f=I\ddot x/R^2$. Se reemplaza en la primera:

$$\bigg(M+\frac I{R^2}\bigg)\ddot x=Mg\sin\theta$$

$$\ddot x=\frac{g\sin\theta}{1+I/MR^2}$$

(c) **Inicio.** El cuerpo está en reposo a una altura $h$ sobre su posición final:

$$E_i=Mgh$$

**Final.** Recorre $h/\sin\theta$ con aceleración constante:

$$\dot x^2=2\ddot x\,\frac h{\sin\theta}=\frac{2gh}{1+I/MR^2}$$

La energía es de traslación y de rotación, con $\dot\varphi=\dot x/R$:

$$E_f=\frac12M\dot x^2+\frac12I\dot\varphi^2=\frac M2\bigg(1+\frac I{MR^2}\bigg)\dot x^2$$

$$E_f=Mgh$$

**Conclusión.** Se conserva. Hay roce, pero actúa sobre un punto en reposo y no trabaja.

(d) **Anillo.** Toda la masa está a distancia $R$:

$$I=MR^2$$

**Disco.** Con densidad $\sigma=M/\pi R^2$ y anillos de radio $r$:

$$I=\int_0^Rr^2\,\sigma\,2\pi r\,dr=\frac{\sigma\pi R^4}2=\frac12MR^2$$

**Roce necesario.** De (b):

$$f=\frac{I\ddot x}{R^2}=\frac{Mg\sin\theta}{1+MR^2/I}$$

**Límite.** El roce estático llega como máximo a $\mu_eN=\mu_eMg\cos\theta$. El cuerpo empieza a deslizar cuando:

$$\tan\theta=\mu_e\bigg(1+\frac{MR^2}I\bigg)$$

- Anillo, $MR^2/I=1$: $\tan\theta=2\mu_e$
- Disco, $MR^2/I=2$: $\tan\theta=3\mu_e$

El anillo desliza antes, porque necesita más roce para girar.
