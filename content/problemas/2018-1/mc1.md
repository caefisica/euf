---
title: Un disco que desliza hasta rodar
topics: [cuerpo-rigido]
---

# pt

Um disco fino homogêneo de raio $R$ e massa $m$ move-se ao longo de uma superfície horizontal. O coeficiente de atrito cinético entre o disco e a superfície horizontal é $\mu$. No instante inicial (ver figura abaixo), a coordenada $x$ do centro do disco está em O, a velocidade do seu centro de massa é $\mathbf v_0=v_0\hat{\mathbf x}$ e a velocidade angular de rotação (em torno do eixo que passa pelo centro e é normal ao disco) é nula. **Apenas quando atinge o ponto A o disco passa a rolar sem deslizar:** enquanto a coordenada $x$ do seu centro percorre o trecho de O até A, a força de atrito cinético age de forma a mudar tanto a velocidade do centro de massa quanto a velocidade angular de rotação. Considere que o plano do disco se mantém paralelo ao plano $xy$ e a aceleração da gravidade é $\mathbf g=-g\hat{\mathbf y}$.

![Disco de raio R sobre uma superfície horizontal, com velocidade v0 para a direita. O centro está sobre o ponto O; o ponto A fica à direita.](mc1-disco.svg)

(a) Indique esquematicamente todas as forças que atuam sobre o disco no trecho OA.

(b) Determine os **módulos** das acelerações linear $a$ e angular $\alpha$ do disco em termos de $R$, $\mu$ e $g$ no trecho OA. O momento de inércia do disco em relação ao eixo que passa pelo seu centro e é normal ao plano do disco é $I=mR^2/2$.

(c) Determine os **módulos** das velocidades linear $v$ e angular $\omega$ do disco para o trecho OA como funções do tempo.

(d) Escreva a relação entre os **módulos** das velocidades linear $v$ e angular $\omega$ do disco quando ele passa a rolar sem deslizar (ponto A). Em seguida, determine o instante de tempo $t_A$ em que a coordenada $x$ do centro do disco atinge o ponto A. Expresse sua resposta em termos de $v_0$, $\mu$ e $g$.

# es

Un disco delgado y homogéneo de radio $R$ y masa $m$ se mueve sobre una superficie horizontal. El coeficiente de fricción cinética entre el disco y la superficie es $\mu$. En el instante inicial (ver la figura), la coordenada $x$ del centro del disco está en O, la velocidad de su centro de masa es $\mathbf v_0=v_0\hat{\mathbf x}$ y la velocidad angular de rotación (alrededor del eje que pasa por el centro y es normal al disco) es nula. **Solo al llegar al punto A el disco empieza a rodar sin deslizar:** mientras la coordenada $x$ de su centro recorre el tramo de O a A, la fricción cinética cambia tanto la velocidad del centro de masa como la velocidad angular. Considera que el plano del disco se mantiene paralelo al plano $xy$ y que la aceleración de la gravedad es $\mathbf g=-g\hat{\mathbf y}$.

![Disco de radio R sobre una superficie horizontal, con velocidad v0 hacia la derecha. El centro está sobre el punto O; el punto A queda a la derecha.](mc1-disco.svg)

(a) Dibuja en un esquema todas las fuerzas que actúan sobre el disco en el tramo OA.

(b) Determina los **módulos** de las aceleraciones lineal $a$ y angular $\alpha$ del disco en términos de $R$, $\mu$ y $g$ en el tramo OA. El momento de inercia del disco respecto al eje que pasa por su centro y es normal a su plano es $I=mR^2/2$.

(c) Determina los **módulos** de las velocidades lineal $v$ y angular $\omega$ del disco en el tramo OA como funciones del tiempo.

(d) Escribe la relación entre los **módulos** de las velocidades lineal $v$ y angular $\omega$ del disco cuando empieza a rodar sin deslizar (punto A). Luego determina el instante $t_A$ en que la coordenada $x$ del centro del disco llega al punto A. Expresa tu respuesta en términos de $v_0$, $\mu$ y $g$.

# pistas

(a) ¿Hacia dónde se mueve, respecto al suelo, el punto del disco que lo toca?

(b) Solo la fricción tiene componente horizontal, y solo ella hace torque respecto al centro.

(c) Las dos aceleraciones son constantes. Una frena el avance y la otra aumenta el giro.

(d) Al rodar sin deslizar, el punto de contacto está en reposo.

# resultados

(a) Tu esquema debe tener tres fuerzas: el peso en el centro, la normal en el punto de contacto y la fricción cinética, también en el contacto y opuesta a $\mathbf v_0$.

![Disco con el peso mg hacia abajo desde el centro, la normal N hacia arriba y la fricción f hacia la izquierda, ambas en el punto de contacto.](mc1-fuerzas.svg)

(b) $a=\mu g$ y $\alpha=\dfrac{2\mu g}{R}$

(c) $v=v_0-\mu gt$ y $\omega=\dfrac{2\mu gt}{R}$

(d) $v=\omega R$ y $t_A=\dfrac{v_0}{3\mu g}$

# solución

(a) Al principio el disco avanza sin girar, así que el punto de contacto desliza hacia la derecha. La fricción cinética se opone a ese deslizamiento y apunta hacia la izquierda.

![Disco con el peso mg hacia abajo desde el centro, la normal N hacia arriba y la fricción f hacia la izquierda, ambas en el punto de contacto.](mc1-fuerzas.svg)

(b) **Fricción.** En la vertical no hay aceleración:

$$N=mg\;\Rightarrow\;f=\mu N=\mu mg$$

**Traslación.** La fricción es la única fuerza horizontal:

$$ma=\mu mg\;\Rightarrow\;a=\mu g$$

**Rotación.** El peso y la normal pasan por el centro y no hacen torque. La fricción actúa a una distancia $R$:

$$fR=I\alpha$$

$$\mu mgR=\frac{mR^2}{2}\alpha\;\Rightarrow\;\alpha=\frac{2\mu g}{R}$$

(c) La fricción es opuesta a la velocidad y la reduce. Su torque hace girar el disco desde el reposo en sentido horario:

$$v=v_0-\mu gt$$

$$\omega=\alpha t=\frac{2\mu gt}{R}$$

(d) **Condición.** La velocidad del punto de contacto es la del centro, $v$, menos la que aporta el giro, $\omega R$. Sin deslizamiento es nula:

$$v=\omega R$$

**Instante.** Con las velocidades de (c):

$$v_0-\mu gt_A=2\mu gt_A$$

$$t_A=\frac{v_0}{3\mu g}$$

**Comprobación.** En ese instante $v=v_0-v_0/3=2v_0/3$: el disco llega a A más lento, pero sin detenerse.
