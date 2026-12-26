---
title: Una bola maciza que empieza deslizando
topics: [cuerpo-rigido]
paper: true
---
# pt
Uma bola de boliche de massa $M$ e raio $R$ é jogada em uma pista perfeitamente horizontal com velocidade inicial $v_0$ e sem girar. Sendo $\mu>0$ o coeficiente de atrito **cinético** entre a bola e a pista e considerando a bola como uma esfera homogênea, qual a velocidade final da mesma após o **deslizamento** cessar? (Considere a bola e a pista como idealmente rígidos. O momento de inércia de uma esfera homogênea em torno de um eixo que passa pelo seu centro de massa é $2MR^2/5$.)

- [x] $\dfrac{5}{7}v_0$
- [ ] $0$
- [ ] $\sqrt{\dfrac{5}{7}}v_0$
- [ ] $\dfrac{1}{1+\mu}v_0$
- [ ] $\dfrac{1}{1+\dfrac{2}{5}\mu}v_0$

# es
Una bola de bolos de masa $M$ y radio $R$ se lanza en una pista perfectamente horizontal con velocidad inicial $v_0$ y sin girar. Si $\mu>0$ es el coeficiente de fricción **cinética** entre la bola y la pista, y se considera la bola como una esfera homogénea, ¿cuál es su velocidad final cuando termina el **deslizamiento**? (Considera que la bola y la pista son idealmente rígidas. El momento de inercia de una esfera homogénea alrededor de un eje que pasa por su centro de masa es $2MR^2/5$.)

# pistas
1. La fricción frena el centro de masa y, a la vez, hace girar la bola. ¿Qué relación hay entre $v$ y $\omega$ cuando deja de deslizar?
2. La energía mecánica no se conserva, porque hay fricción cinética. Busca otra cantidad que sí se conserve.
3. La fricción actúa en el suelo. Respecto de un punto de la pista, su torque es cero, y el momento angular de la bola se conserva.

# solución
Toma el momento angular respecto de un punto fijo de la pista, sobre la línea del movimiento. La fricción pasa por esa línea y no hace torque. El peso y la normal se cancelan. El momento angular se conserva:

$$MRv_0=MRv+I\omega$$

Cuando el deslizamiento termina, la bola rueda con $\omega=v/R$. Con $I=\frac{2}{5}MR^2$:

$$MRv_0=MRv\left(1+\frac{2}{5}\right)=\frac{7}{5}MRv$$

$$v=\frac{5}{7}v_0$$

**Comprobación.** Por fuerzas: la fricción $\mu Mg$ da $v=v_0-\mu gt$ y $\omega=\mu MgRt/I$. Al pedir $v=\omega R$ sale $\mu gt=\frac{2}{7}v_0$, y otra vez $v=\frac{5}{7}v_0$. El coeficiente $\mu$ solo decide cuánto tarda la bola en rodar.

**Error común.** Conservar la energía cinética da $\sqrt{5/7}v_0$. La fricción cinética disipa energía mientras la bola desliza: al final queda $5/7$ de la inicial.
