---
title: Una esfera conductora entre dos dieléctricos
topics: [materiales, electrostatica]
---

# pt

Uma esfera condutora maciça de raio $R$ está carregada e imersa simetricamente entre dois dielétricos de permissividades elétricas $\varepsilon_1$ e $\varepsilon_2$, conforme ilustrado na figura abaixo. Resolvendo-se a equação de Laplace, pode-se mostrar que o potencial eletrostático fora da esfera ($r>R$) é dado por $V(\vec r)=A/r$, sendo $A$ uma constante e $r=|\vec r|$. Expresse as suas respostas em termos de $A$, $R$, $\varepsilon_1$, $\varepsilon_2$, e da posição $\vec r$.

![Esfera centrada na origem O. O dielétrico 1 ocupa o semiespaço acima do plano z = 0 e o dielétrico 2, o de baixo.](em2-esfera.svg)

(a) Calcule o potencial eletrostático $V(\vec r)$ e o campo elétrico $\vec E(\vec r)$ no interior da esfera ($r<R$).

(b) Calcule o campo elétrico $\vec E(\vec r)$ e o deslocamento elétrico $\vec D(\vec r)$ fora da esfera ($r>R$), em cada dielétrico (dielétrico 1 e dielétrico 2).

(c) Quais são as densidades superficiais de carga livre na superfície da esfera condutora adjacente a cada um dos dielétricos?

(d) Há carga de polarização na interface entre os dois dielétricos? Se sim, quanto vale a densidade superficial dessa carga? Se não, justifique.

# es

Una esfera conductora maciza de radio $R$ está cargada y sumergida simétricamente entre dos dieléctricos de permitividades eléctricas $\varepsilon_1$ y $\varepsilon_2$, como muestra la figura. Al resolver la ecuación de Laplace se puede mostrar que el potencial electrostático fuera de la esfera ($r>R$) es $V(\vec r)=A/r$, donde $A$ es una constante y $r=|\vec r|$. Expresa tus respuestas en términos de $A$, $R$, $\varepsilon_1$, $\varepsilon_2$ y la posición $\vec r$.

![Esfera centrada en el origen O. El dieléctrico 1 ocupa el semiespacio sobre el plano z = 0 y el dieléctrico 2, el de abajo.](em2-esfera.svg)

(a) Calcula el potencial electrostático $V(\vec r)$ y el campo eléctrico $\vec E(\vec r)$ en el interior de la esfera ($r<R$).

(b) Calcula el campo eléctrico $\vec E(\vec r)$ y el desplazamiento eléctrico $\vec D(\vec r)$ fuera de la esfera ($r>R$), en cada dieléctrico (dieléctrico 1 y dieléctrico 2).

(c) ¿Cuáles son las densidades superficiales de carga libre en la superficie de la esfera conductora junto a cada dieléctrico?

(d) ¿Hay carga de polarización en la interfaz entre los dos dieléctricos? Si la hay, ¿cuánto vale su densidad superficial? Si no, justifica.

# pistas

(a) ¿Qué pasa con el campo y el potencial dentro de un conductor en equilibrio? El potencial es continuo en $r=R$.

(b) $\vec E=-\nabla V$ y $\vec D=\varepsilon\vec E$.

(c) Junto a un conductor, la componente normal de $\vec D$ es la densidad de carga libre.

(d) La carga de polarización en una superficie depende de la componente normal de $\vec P$. ¿Hacia dónde apunta $\vec P$ en el plano $z=0$?

# resultados

(a) $V=\dfrac AR$, constante; $\vec E=0$

(b) $\vec E=\dfrac A{r^2}\hat r$ en los dos dieléctricos.

$\vec D_1=\dfrac{\varepsilon_1A}{r^2}\hat r$; $\vec D_2=\dfrac{\varepsilon_2A}{r^2}\hat r$

(c) $\sigma_1=\dfrac{\varepsilon_1A}{R^2}$; $\sigma_2=\dfrac{\varepsilon_2A}{R^2}$

(d) No hay. Tu respuesta debe decir que la polarización es radial, y por eso paralela a la interfaz: no tiene componente normal.

# solución

(a) En un conductor en equilibrio el campo es nulo, así que el potencial es constante. Como es continuo en la superficie, vale lo mismo que justo afuera:

$$V(r<R)=\frac AR$$

$$\vec E(r<R)=0$$

(b) **Campo.** El potencial depende solo de $r$:

$$\vec E=-\frac{dV}{dr}\hat r=\frac A{r^2}\hat r$$

Es igual en los dos medios.

**Desplazamiento.** $\vec D=\varepsilon\vec E$ sí cambia de un medio al otro:

$$\vec D_1=\frac{\varepsilon_1A}{r^2}\hat r$$

$$\vec D_2=\frac{\varepsilon_2A}{r^2}\hat r$$

**Comprobación.** En la interfaz, $\vec E$ es tangencial y continuo, y $\vec D$ no tiene componente normal. Se cumplen las dos condiciones de frontera sin carga libre en la interfaz.

(c) Dentro del conductor $\vec D=0$, así que $\sigma=\vec D\cdot\hat r$ en $r=R$:

$$\sigma_1=\frac{\varepsilon_1A}{R^2}$$

$$\sigma_2=\frac{\varepsilon_2A}{R^2}$$

La carga libre se acumula más junto al dieléctrico de mayor permitividad.

(d) La polarización en cada medio es

$$\vec P_i=(\varepsilon_i-\varepsilon_0)\vec E=(\varepsilon_i-\varepsilon_0)\frac A{r^2}\hat r$$

En el plano $z=0$, $\hat r$ está contenido en el plano y es perpendicular a la normal $\hat z$. La densidad de carga de polarización en la interfaz es

$$\sigma_P=\left(\vec P_2-\vec P_1\right)\cdot\hat z=0$$

No hay carga de polarización en la interfaz. Sí la hay en los dieléctricos junto a la esfera, donde $\vec P$ es normal a la superficie.
