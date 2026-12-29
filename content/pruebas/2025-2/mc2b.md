---
title: Una partícula en el ecuador de un astro de masa M
topics: [gravitacion, newton]
paper: true
---
# pt
Uma partícula de prova está em repouso sobre a superfície de um astro de massa $M$ uniformemente distribuída em uma esfera de raio $R$. O astro começa a girar (com sua velocidade angular $\omega$ aumentando muito lentamente) em torno de um eixo que passa por seu centro, com a partícula sobre o equador. Sendo $\mu>0$ o coeficiente de atrito entre essa partícula e o astro, e $G$ a constante da gravitação universal, qual a máxima velocidade angular de rotação que a partícula pode ter?

- [x] $\omega_{\text{max}}=\sqrt{\dfrac{GM}{R^3}}$
- [ ] $\omega_{\text{max}}=\omega$. Como a velocidade angular aumenta muito lentamente e $\mu>0$, a máxima velocidade angular da partícula é a mesma do astro.
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{\mu GM}{R^3}}$
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{\sqrt{1+\mu^2}GM}{R^3}}$
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{\sqrt{|1-\mu^2|}GM}{R^3}}$

# es
Una partícula de prueba está en reposo sobre la superficie de un astro de masa $M$ distribuida uniformemente en una esfera de radio $R$. El astro empieza a girar (con su velocidad angular $\omega$ aumentando muy lentamente) alrededor de un eje que pasa por su centro, con la partícula sobre el ecuador. Si $\mu>0$ es el coeficiente de fricción entre la partícula y el astro, y $G$ es la constante de gravitación universal, ¿cuál es la máxima velocidad angular de rotación que puede tener la partícula?

- [x] $\omega_{\text{max}}=\sqrt{\dfrac{GM}{R^3}}$
- [ ] $\omega_{\text{max}}=\omega$. Como la velocidad angular aumenta muy lentamente y $\mu>0$, la máxima velocidad angular de la partícula es la misma que la del astro.
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{\mu GM}{R^3}}$
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{\sqrt{1+\mu^2}GM}{R^3}}$
- [ ] $\omega_{\text{max}}=\sqrt{\dfrac{\sqrt{|1-\mu^2|}GM}{R^3}}$

# pistas
1. La partícula describe un círculo de radio $R$. ¿Qué fuerza la lleva hacia el centro, y cuál empuja hacia afuera?
2. El astro no puede jalar la partícula con la normal, solo empujarla. Eso pone un límite a $\omega$.
3. La fricción es tangente a la superficie, perpendicular a la dirección radial. No ayuda a sostener el giro.

# errores

1. La partícula acompaña al astro solo mientras lo toca. Cuando la gravedad ya no alcanza como fuerza centrípeta, la normal se anula, no hay fricción y la partícula se despega.
2. Pone la fricción como fuerza centrípeta. Eso vale en un disco horizontal. En el ecuador, la fricción es tangente a la superficie y la que apunta al centro es la gravedad.
3. Suma la normal y la fricción como si juntas apuntaran al centro. En el ecuador la normal apunta hacia afuera y la fricción es tangente: ninguna de las dos atrae a la partícula.
4. Mezcla la fricción con la gravedad, pero la fricción es tangente a la superficie y no cambia la fuerza hacia el centro. Con $\mu=1$ esta opción da cero, como si la partícula se soltara con cualquier giro.

# solución
La partícula gira con el astro en un círculo de radio $R$. Se busca hasta qué $\omega$ la gravedad alcanza para mantenerla en ese círculo.

**Dirección radial.** En el ecuador, la gravedad apunta hacia el centro del círculo y la normal $N$ hacia afuera. Con $m$ como masa de la partícula, la segunda ley da

$$\frac{GMm}{R^2}-N=m\omega^2R$$

$$N=\frac{GMm}{R^2}-m\omega^2R$$

**Límite.** Al crecer $\omega$, $N$ disminuye. El suelo solo puede empujar, no jalar: la partícula pierde el contacto cuando $N=0$. La masa $m$ se cancela:

$$\frac{GM}{R^2}=\omega_{\text{max}}^2R$$

Se divide entre $R$ y se saca la raíz:

$$\omega_{\text{max}}=\sqrt{\frac{GM}{R^3}}$$

**Papel de la fricción.** La fricción solo tiene que acelerar la partícula a lo largo del ecuador. Como $\omega$ aumenta muy lentamente, esa fuerza es casi nula y $\mu$ no aparece.

**Comprobación.** Es la velocidad angular de una órbita circular de radio $R$, la tercera ley de Kepler. En el límite, la partícula es un satélite rasante que ya no necesita el suelo.

**Error común.** Poner la fricción como fuerza centrípeta. Eso daría un factor $\mu$ dentro de la raíz, como en un disco horizontal.
