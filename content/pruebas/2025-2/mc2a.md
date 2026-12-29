---
title: Una partícula en el ecuador de un astro que gira
topics: [gravitacion, newton]
paper: true
---
# pt
Uma partícula de prova está em repouso sobre a superfície de um astro de densidade uniforme $\rho$ e perfeitamente esférico de raio $R$. O astro começa a girar (com velocidade angular $\omega$ aumentando muito lentamente) em torno de um eixo que passa por seu centro, com a partícula sobre o equador. Sendo $\mu>0$ o coeficiente de atrito entre essa partícula e o astro, e $G$ a constante da gravitação universal, qual a máxima velocidade angular de rotação que a partícula pode ter?

- [x] $\omega_{\text{max}}=\sqrt{\dfrac{4\pi\rho G}{3}}$
- [ ] $\omega_{\text{max}}=\omega$. Como a velocidade angular aumenta muito lentamente e $\mu>0$, a máxima velocidade angular da partícula é a mesma do astro.
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{4\pi\mu\rho G}{3}}$
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{4\pi\sqrt{1+\mu^2}\rho G}{3}}$
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{4\pi\sqrt{|1-\mu^2|}\rho G}{3}}$

# es
Una partícula de prueba está en reposo sobre la superficie de un astro de densidad uniforme $\rho$, perfectamente esférico y de radio $R$. El astro empieza a girar (con velocidad angular $\omega$ que aumenta muy lentamente) alrededor de un eje que pasa por su centro, con la partícula sobre el ecuador. Si $\mu>0$ es el coeficiente de fricción entre la partícula y el astro, y $G$ es la constante de gravitación universal, ¿cuál es la máxima velocidad angular de rotación que puede tener la partícula?

- [x] $\omega_{\text{max}}=\sqrt{\dfrac{4\pi\rho G}{3}}$
- [ ] $\omega_{\text{max}}=\omega$. Como la velocidad angular aumenta muy lentamente y $\mu>0$, la máxima velocidad angular de la partícula es la misma que la del astro.
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{4\pi\mu\rho G}{3}}$
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{4\pi\sqrt{1+\mu^2}\rho G}{3}}$
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{4\pi\sqrt{|1-\mu^2|}\rho G}{3}}$

# pistas
1. Dibuja las fuerzas sobre la partícula en el ecuador. ¿Cuáles apuntan hacia el centro del círculo que describe?
2. La normal solo puede empujar hacia afuera. ¿Cuánto vale en el instante en que la partícula está por despegar?
3. En el ecuador la gravedad ya apunta hacia el centro del círculo. La fricción es tangente a la superficie, y solo hace falta para acelerar la partícula muy de a poco.

# errores

1. La partícula acompaña al astro solo mientras lo toca. Cuando la gravedad ya no alcanza como fuerza centrípeta, la normal se anula, no hay fricción y la partícula se despega.
2. Pone la fricción como fuerza centrípeta. Eso vale en un disco horizontal. En el ecuador, la fricción es tangente a la superficie y la que apunta al centro es la gravedad.
3. Suma la normal y la fricción como si juntas apuntaran al centro. En el ecuador la normal apunta hacia afuera y la fricción es tangente: ninguna de las dos atrae a la partícula.
4. Mezcla la fricción con la gravedad, pero la fricción es tangente a la superficie y no cambia la fuerza hacia el centro. Con $\mu=1$ esta opción da cero, como si la partícula se soltara con cualquier giro.

# solución
La partícula gira con el astro en un círculo de radio $R$. Se busca hasta qué $\omega$ la gravedad alcanza para mantenerla en ese círculo.

**Dirección radial.** En el ecuador, la gravedad apunta hacia el centro del círculo y la normal $N$ hacia afuera. Con $M$ como masa del astro y $m$ como masa de la partícula, la segunda ley da

$$\frac{GMm}{R^2}-N=m\omega^2R$$

$$N=\frac{GMm}{R^2}-m\omega^2R$$

**Límite.** Al crecer $\omega$, $N$ disminuye. El suelo solo puede empujar, no jalar: la partícula sigue apoyada mientras $N\ge0$. El límite es $N=0$. Se divide entre $mR$:

$$\omega_{\text{max}}^2=\frac{GM}{R^3}$$

**Densidad.** La masa del astro es la densidad por el volumen de la esfera, $M=\frac43\pi R^3\rho$. El radio se cancela:

$$\omega_{\text{max}}^2=\frac{G}{R^3}\cdot\frac43\pi R^3\rho=\frac{4\pi\rho G}{3}$$

$$\omega_{\text{max}}=\sqrt{\frac{4\pi\rho G}{3}}$$

**Papel de la fricción.** La fricción es tangente a la superficie. Como $\omega$ aumenta muy lentamente, la fuerza tangencial necesaria es casi nula y basta cualquier $\mu>0$. Por eso $\mu$ no aparece.

**Comprobación.** Con $\rho\approx5500\un{kg/m^3}$, la densidad de la Tierra, sale $\omega_{\text{max}}\approx1{,}2\times10^{-3}\un{rad/s}$. Es un período de unos $84$ minutos, el de un satélite rasante.

**Error común.** Poner la fricción como fuerza centrípeta. Eso vale para un objeto sobre un disco horizontal, no en el ecuador de un astro.
