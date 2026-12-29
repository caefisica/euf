---
title: Masa de una rueda en un banco giratorio
topics: [cuerpo-rigido]
paper: true
---
# pt
![Uma aluna sentada em um banquinho giratório segura o eixo vertical de uma roda de bicicleta, à distância b do eixo do banco. A roda gira na horizontal e seu momento angular inicial aponta para cima.](alumna-rueda.svg)

Em uma demonstração de conservação do momento angular em sala de aula, uma aluna está sentada em um banquinho que pode girar livremente em torno de um eixo vertical. Inicialmente, a aluna está em repouso, segurando o eixo de uma roda de bicicleta a uma distância $b$ do eixo do banco, com a roda girando em torno do seu próprio eixo de simetria, como ilustrado na figura. A roda gira em um plano horizontal com velocidade angular $\omega_0$, de modo que seu momento angular inicial é $\mathbf L_i=I_{\mathrm r}\omega_0\hat z$, sendo $I_{\mathrm r}$ o momento de inércia da roda em torno de seu eixo de simetria. Em um dado instante, a aluna gira a roda de modo a inverter a orientação do seu eixo em 180°, fazendo com que o vetor momento angular da roda passe a apontar na direção $-\hat z$ (para baixo). Sabendo que o momento de inércia do conjunto “aluna + banquinho” em torno do eixo vertical do banco é $I_{\mathrm{ab}}$ e que a velocidade angular final da aluna é $\omega'$, determine a massa $M$ da roda. Despreze torques externos sobre o sistema.

- [x] $M=\dfrac{2I_{\mathrm r}\omega_0}{b^2\omega'}-\dfrac{I_{\mathrm{ab}}}{b^2}$
- [ ] $M=\dfrac{I_{\mathrm r}\omega_0}{b^2\omega'}-\dfrac{I_{\mathrm{ab}}}{b^2}$
- [ ] $M=\dfrac{I_{\mathrm r}\omega_0}{2b^2\omega'}-\dfrac{I_{\mathrm{ab}}}{2b^2}$
- [ ] $M=\dfrac{I_{\mathrm r}\omega_0}{b^2\omega'}-\dfrac{2I_{\mathrm{ab}}}{b^2}$
- [ ] $M=\dfrac{I_{\mathrm r}\omega_0}{b^2\omega'}$

# es
![Una alumna sentada en un banquito giratorio sostiene el eje vertical de una rueda de bicicleta, a una distancia b del eje del banco. La rueda gira en horizontal y su momento angular inicial apunta hacia arriba.](alumna-rueda.svg)

En una demostración de conservación del momento angular en clase, una alumna está sentada en un banquito que puede girar libremente alrededor de un eje vertical. Al inicio la alumna está en reposo y sostiene el eje de una rueda de bicicleta a una distancia $b$ del eje del banco, con la rueda girando alrededor de su propio eje de simetría, como muestra la figura. La rueda gira en un plano horizontal con velocidad angular $\omega_0$, de modo que su momento angular inicial es $\mathbf L_i=I_{\mathrm r}\omega_0\hat z$, donde $I_{\mathrm r}$ es el momento de inercia de la rueda respecto a su eje de simetría. En cierto instante, la alumna voltea la rueda e invierte la orientación de su eje en 180°, de modo que el vector momento angular de la rueda pasa a apuntar en la dirección $-\hat z$ (hacia abajo). El momento de inercia del conjunto “alumna + banquito” respecto al eje vertical del banco es $I_{\mathrm{ab}}$ y la velocidad angular final de la alumna es $\omega'$. Halla la masa $M$ de la rueda. Desprecia los torques externos sobre el sistema.

# pistas
1. Ningún torque externo actúa en la dirección $z$. Compara el momento angular total antes y después de voltear la rueda.
2. La masa $M$ entra porque la rueda, a una distancia $b$ del eje del banco, gira junto con la alumna.
3. El giro propio de la rueda pasa de $+I_{\mathrm r}\omega_0$ a $-I_{\mathrm r}\omega_0$. ¿Cuánto debe ganar el resto del sistema?

# errores
1. Olvida el factor 2. Sería correcta si la rueda se detuviera, pero se invierte: su momento angular cambia en $-2I_{\mathrm r}\omega_0$.
2. Sale de $I_{\mathrm r}\omega_0=(I_{\mathrm{ab}}+2Mb^2)\,\omega'$, con el 2 en el lugar equivocado. El 2 multiplica a $I_{\mathrm r}\omega_0$, porque la rueda se invierte.
3. Sale de $I_{\mathrm r}\omega_0=(2I_{\mathrm{ab}}+Mb^2)\,\omega'$, con el 2 en el lugar equivocado. El 2 multiplica a $I_{\mathrm r}\omega_0$, porque la rueda se invierte.
4. Olvida el factor 2 y también a la alumna con el banquito. Sin $I_{\mathrm{ab}}$, toda la inercia sería de la rueda.

# solución
El banquito gira libremente y no hay torque externo sobre el eje vertical. La fuerza con que la alumna voltea la rueda es interna. Por eso se conserva la componente $z$ del momento angular del conjunto “alumna + banquito + rueda”.

**Al inicio.** Solo gira la rueda alrededor de su eje:

$$L_z=I_{\mathrm r}\omega_0$$

**Al final.** Hay dos partes:

- El giro propio de la rueda, ahora invertido, aporta $-I_{\mathrm r}\omega_0$.
- La alumna y el banquito giran con $\omega'$ y aportan $I_{\mathrm{ab}}\omega'$. La rueda va con ellos: su centro de masa recorre un círculo de radio $b$ y aporta $Mb^2\omega'$.

**Conservación.** Se igualan los dos valores:

$$I_{\mathrm r}\omega_0=-I_{\mathrm r}\omega_0+(I_{\mathrm{ab}}+Mb^2)\,\omega'$$

$$(I_{\mathrm{ab}}+Mb^2)\,\omega'=2I_{\mathrm r}\omega_0$$

**Masa.** Se divide entre $\omega'$ y se resta $I_{\mathrm{ab}}$:

$$Mb^2=\frac{2I_{\mathrm r}\omega_0}{\omega'}-I_{\mathrm{ab}}$$

Se divide entre $b^2$:

$$M=\frac{2I_{\mathrm r}\omega_0}{b^2\omega'}-\frac{I_{\mathrm{ab}}}{b^2}$$

**Comprobación.** Los dos términos son un momento de inercia entre una longitud al cuadrado, es decir, una masa. Además, una $\omega'$ más pequeña corresponde a una rueda más pesada, como debe ser.

**Error común.** Olvidar el factor 2. La rueda no se detiene, se invierte.

**Un detalle del enunciado.** El original llama a $I_{\mathrm r}$ “momento angular da roda”. Es una errata: por la fórmula $I_{\mathrm r}\omega_0$, se trata del momento de inercia, y así está escrito aquí.
