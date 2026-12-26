---
notes:
  Principios fundamentales: mecánica-clásica/1-principios-fundamentales
  Movimiento en una dimensión: mecánica-analítica/5-movimiento-en-una-dimensión
  Mecánica en tres dimensiones: mecánica-analítica/2-mecánica-en-tres-dimensiones
---
## Ideas

- La segunda ley vale para un cuerpo que elegiste y en un marco inercial. Primero di qué cuerpo es, y después dibuja solo las fuerzas que actúan sobre él.
- La normal y la tensión no tienen fórmula propia. Toman el valor que hace falta para cumplir el vínculo.
- La fricción estática se ajusta hasta un máximo. La cinética tiene un valor fijo y se opone al deslizamiento entre las superficies.
- El trabajo de la fuerza total cambia la energía cinética. Si todas las fuerzas que trabajan son conservativas, la energía mecánica no cambia.

## Fórmulas

Segunda ley, con masa constante:

$$\vec F=\frac{\dd\vec p}{\dd t}=m\vec a$$

Fricción estática y cinética:

$$f_e\le\mu_eN,\qquad f_c=\mu_cN$$

Aceleración en coordenadas polares:

$$a_r=\ddot r-r\dot\theta^2$$

$$a_\theta=r\ddot\theta+2\dot r\dot\theta$$

En un círculo de radio $R$ la parte radial apunta al centro y vale $v^2/R$.

Trabajo y energía:

$$W=\int\vec F\cdot\dd\vec r=\Delta K$$

$$\vec F=-\nabla U,\qquad P=\vec F\cdot\vec v$$

Fuerza que solo depende de la velocidad:

$$t=m\int_{v_0}^{v}\frac{\dd v'}{F(v')}$$

Con $F=-bv$ sale $v=v_0\,\ee^{-bt/m}$, y el cuerpo se detiene después de recorrer $mv_0/b$.

En una dimensión, la energía da el movimiento completo:

$$\dot x=\pm\sqrt{\frac{2}{m}\left[E-U(x)\right]}$$

Los puntos de retorno cumplen $U(x)=E$. Hay equilibrio donde $U'=0$, y es estable si $U''>0$.

## Cómo atacar un problema

1. Decide si preguntan por fuerzas o por velocidades. Para velocidades entre dos puntos, la energía suele ser el camino corto.
2. Si preguntan por una fuerza de contacto, usa la segunda ley en la dirección de esa fuerza.
3. Pon un eje a lo largo de la aceleración.
4. "A punto de deslizar" quiere decir $f_e=\mu_eN$. "A punto de despegar" quiere decir $N=0$.
5. Revisa el resultado en un caso extremo: ángulo cero, masa muy grande, sin fricción.

## Cuidado

- $N=mg$ solo vale en un plano horizontal, sin otra fuerza vertical y sin aceleración vertical.
- La fuerza centrípeta no es una fuerza más. Es el nombre de la suma de las fuerzas hacia el centro.
- La normal no trabaja sobre una superficie fija, pero sí puede trabajar si la superficie se mueve.
