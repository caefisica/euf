---
title: Anillo que gira en un campo magnético uniforme
topics: [induccion]
paper: true
---
# pt
Um anel metálico muito fino e de diâmetro $D=10\ \mathrm{cm}$ é posto a girar com frequência de $5{,}0\ \mathrm{Hz}$ em uma região do espaço onde há um campo magnético uniforme de magnitude $B=2{,}0\times10^{-3}\ \mathrm T$ (vide figura). Verifica-se que a resistência elétrica no anel é de $4{,}9\ \mathrm{m\Omega}$. Qual é a amplitude e a frequência da corrente alternada que se estabelece no anel?

![Um anel horizontal de diâmetro D gira com velocidade angular ω em torno de um eixo horizontal que passa por um diâmetro. O campo B é vertical, para cima.](anillo.svg)

- [x] $1{,}0\times10^{-1}\ \mathrm A$ e $5{,}0\ \mathrm{Hz}$
- [ ] $5{,}0\times10^{-2}\ \mathrm A$ e $2{,}5\ \mathrm{Hz}$
- [ ] $1{,}0\times10^{-1}\ \mathrm A$ e $2{,}5\ \mathrm{Hz}$
- [ ] $5{,}0\times10^{-2}\ \mathrm A$ e $10\ \mathrm{Hz}$
- [ ] $1{,}0\times10^{-1}\ \mathrm A$ e $10\ \mathrm{Hz}$

# es
Un anillo metálico muy delgado de diámetro $D=10\ \mathrm{cm}$ gira con una frecuencia de $5{,}0\ \mathrm{Hz}$ en una región donde hay un campo magnético uniforme de magnitud $B=2{,}0\times10^{-3}\ \mathrm T$ (mira la figura). La resistencia eléctrica del anillo es $4{,}9\ \mathrm{m\Omega}$. ¿Cuáles son la amplitud y la frecuencia de la corriente alterna que se establece en el anillo?

![Un anillo horizontal de diámetro D gira con velocidad angular ω alrededor de un eje horizontal que pasa por un diámetro. El campo B es vertical, hacia arriba.](anillo.svg)

- [x] $1{,}0\times10^{-1}\ \mathrm A$ y $5{,}0\ \mathrm{Hz}$
- [ ] $5{,}0\times10^{-2}\ \mathrm A$ y $2{,}5\ \mathrm{Hz}$
- [ ] $1{,}0\times10^{-1}\ \mathrm A$ y $2{,}5\ \mathrm{Hz}$
- [ ] $5{,}0\times10^{-2}\ \mathrm A$ y $10\ \mathrm{Hz}$
- [ ] $1{,}0\times10^{-1}\ \mathrm A$ y $10\ \mathrm{Hz}$

# pistas
1. El campo no cambia, pero el ángulo entre el campo y el anillo sí. Escribe el flujo en función del tiempo.
2. La amplitud de la fem es $BA\omega$, con $A=\pi D^2/4$ y $\omega=2\pi f$.
3. ¿Cuánto tarda el flujo en volver a su valor inicial, con el mismo signo?

# errores

1. La amplitud y la frecuencia son la mitad. La amplitud es $\frac{BA\omega}R=0{,}10\un A$, y la corriente completa un ciclo por vuelta.
2. La amplitud es correcta, pero la frecuencia es la mitad. En cada vuelta la corriente completa un ciclo, no medio.
3. La amplitud es la mitad de $\frac{BA\omega}R$. Y $10\un{Hz}$ cuenta los dos máximos de cada vuelta, pero en uno la corriente circula al revés.
4. Cuenta los dos máximos de intensidad de cada vuelta. En uno la corriente circula en un sentido y en el otro al revés, así que son un solo ciclo.

# solución
**Paso 1: el flujo.** El campo es constante, pero el anillo gira alrededor de un diámetro perpendicular al campo. El ángulo entre el campo y la normal al anillo es $\omega t$, y el flujo es

$$\Phi=BA\cos(\omega t),\qquad A=\pi\left(\frac D2\right)^2=\frac{\pi D^2}{4}$$

**Paso 2: la corriente.** La ley de Faraday da la fem, y la ley de Ohm la corriente:

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=BA\omega\sen(\omega t)$$

$$i=\frac{\mathcal E}{R}=\frac{BA\omega}{R}\sen(\omega t)$$

**Paso 3: la frecuencia.** La corriente lleva $\sen(\omega t)$, con la misma $\omega$ del giro. Su frecuencia es la del anillo: $5{,}0\ \mathrm{Hz}$.

**Paso 4: la amplitud.** El área y la velocidad angular son

$$A=\frac{\pi(0{,}10\ \mathrm m)^2}{4}=7{,}85\times10^{-3}\ \mathrm{m^2}$$

$$\omega=2\pi f=2\pi(5{,}0\ \mathrm{Hz})=31{,}4\ \mathrm{rad/s}$$

La amplitud de la fem es

$$\mathcal E_0=BA\omega=(2{,}0\times10^{-3})(7{,}85\times10^{-3})(31{,}4)\ \mathrm V=4{,}9\times10^{-4}\ \mathrm V$$

Dividimos entre la resistencia, $4{,}9\ \mathrm{m\Omega}=4{,}9\times10^{-3}\ \mathrm\Omega$:

$$i_0=\frac{4{,}9\times10^{-4}\ \mathrm V}{4{,}9\times10^{-3}\ \mathrm\Omega}=1{,}0\times10^{-1}\ \mathrm A$$

**Comprobación.** En el examen no hay calculadora. Conviene juntar las $\pi$ antes de poner números:

$$BA\omega=B\cdot\frac{\pi D^2}{4}\cdot2\pi f=\frac{\pi^2}{2}BD^2f$$

Con $\pi^2\approx10$ sale $5\times(2\times10^{-3})(10^{-2})(5)=5\times10^{-4}\ \mathrm V$, de acuerdo con lo anterior.

**Error común.** Responder $10\ \mathrm{Hz}$ porque la corriente tiene dos máximos de intensidad por vuelta. En uno circula en un sentido y en el otro al revés, así que el ciclo completo dura una vuelta. El otro error es usar $D$ como si fuera el radio, que da cuatro veces más área.
