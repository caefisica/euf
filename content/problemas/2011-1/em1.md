---
title: Chocolate en polvo cargado dentro de una tubería
topics: [electrostatica]
---

# pt

Em uma fábrica de chocolate em pó, utiliza-se tubulações com ar comprimido para mover o chocolate em pó entre diferentes setores. Entretanto, com o atrito, o chocolate acaba ficando eletricamente carregado, de tal forma que temos uma densidade volumétrica uniforme de cargas positivas $\rho$ dentro da tubulação de raio $R$. Suponha que os tubos são condutores e encontram-se aterrados, e que a constante dielétrica do ar não é alterada pelo chocolate em pó.

(a) Calcule o campo elétrico dentro e fora da tubulação, considerando que esta é um cilindro muito longo.

(b) Calcule o potencial elétrico dentro e fora da tubulação. Tome $V=0$ na parede do tubo.

(c) Esboce o gráfico do campo elétrico e do potencial em função da distância ao eixo da tubulação.

(d) Se o campo elétrico for maior que um certo valor $E_0$, podemos ter o rompimento da rigidez dielétrica do ar, resultando numa faísca elétrica. Como o chocolate em pó é muito inflamável, uma faísca no interior da tubulação poderia causar uma explosão. Determine qual condição a tubulação deve satisfazer para evitar este risco.

# es

En una fábrica de chocolate en polvo se usan tuberías con aire comprimido para mover el chocolate en polvo entre diferentes sectores. Sin embargo, con el roce, el chocolate termina cargado eléctricamente, de tal forma que hay una densidad volumétrica uniforme de cargas positivas $\rho$ dentro de la tubería de radio $R$. Supón que los tubos son conductores y están conectados a tierra, y que el chocolate en polvo no altera la constante dieléctrica del aire.

(a) Calcula el campo eléctrico dentro y fuera de la tubería, considerando que es un cilindro muy largo.

(b) Calcula el potencial eléctrico dentro y fuera de la tubería. Toma $V=0$ en la pared del tubo.

(c) Esboza el gráfico del campo eléctrico y del potencial en función de la distancia al eje de la tubería.

(d) Si el campo eléctrico es mayor que cierto valor $E_0$, se puede romper la rigidez dieléctrica del aire y saltar una chispa eléctrica. Como el chocolate en polvo es muy inflamable, una chispa en el interior de la tubería podría causar una explosión. Determina qué condición debe cumplir la tubería para evitar este riesgo.

# pistas

(a) Aplica la ley de Gauss a un cilindro de radio $r$. Fuera, recuerda que el tubo está a tierra: ¿qué carga toma?

(b) $V(r)=\displaystyle\int_r^RE\,dr'$, porque $V(R)=0$.

(c) Marca los valores en $r=0$ y en $r=R$. ¿Alguna de las dos curvas salta?

(d) ¿Dónde es máximo el campo?

# resultados

(a) $E=\dfrac{\rho r}{2\epsilon_0}$ dentro, radial hacia fuera, y $E=0$ fuera

(b) $V=\dfrac\rho{4\epsilon_0}\big(R^2-r^2\big)$ dentro y $V=0$ fuera

(c) Tu esquema debe mostrar:

- $E$: una recta desde $0$ hasta $\dfrac{\rho R}{2\epsilon_0}$ en $r=R$, donde salta a cero
- $V$: una parábola desde $\dfrac{\rho R^2}{4\epsilon_0}$ en el eje hasta $0$ en $r=R$, sin saltos

(d) $\dfrac{\rho R}{2\epsilon_0}<E_0$, es decir, $R<\dfrac{2\epsilon_0E_0}\rho$

# solución

(a) **Dentro.** Por simetría el campo es radial. Se aplica la ley de Gauss a un cilindro de radio $r<R$ y longitud $\ell$:

$$E\cdot2\pi r\ell=\frac{\rho\,\pi r^2\ell}{\epsilon_0}\;\Rightarrow\;E=\frac{\rho r}{2\epsilon_0}$$

La constante dieléctrica del aire es prácticamente 1, por eso aparece $\epsilon_0$.

**Fuera.** El tubo a tierra tiene el mismo potencial que los puntos muy lejanos, y fuera no hay cargas. El potencial es constante y $E=0$. De tierra llega al tubo una carga por unidad de longitud $-\rho\pi R^2$, que cancela la del chocolate.

(b) **Dentro.** Desde la pared, donde $V=0$:

$$V(r)=\int_r^R\frac{\rho r'}{2\epsilon_0}\,dr'=\frac\rho{4\epsilon_0}\big(R^2-r^2\big)$$

**Fuera.** $E=0$ y $V(R)=0$, así que $V=0$.

(c) **Gráficos.**

![Arriba, E crece en línea recta hasta r = R y cae a cero. Abajo, V baja como una parábola desde el eje hasta cero en r = R](em1-graficas.svg)

$E$ salta en la pared por la carga superficial del tubo. $V$ es continuo.

(d) **Campo máximo.** $E$ crece con $r$, así que el máximo está junto a la pared:

$$E_{\text{máx}}=\frac{\rho R}{2\epsilon_0}<E_0\;\Rightarrow\;R<\frac{2\epsilon_0E_0}\rho$$

Cuanto más cargado está el polvo, más delgada debe ser la tubería.
