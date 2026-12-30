---
title: Energía libre por átomo de un sólido de osciladores
topics: [ensembles, potenciales]
paper: true
---
# pt
Em um modelo simplificado para um sólido cristalino, supõe-se que cada um dos $N$ átomos de uma rede está associado a três modos de vibração, todos com a mesma frequência angular $\omega$. Os modos de vibração são descritos como osciladores harmônicos quânticos unidimensionais e independentes. O sólido está em contato com um reservatório à temperatura $T$.

Se $\kB$ é a constante de Boltzmann e $\hbar$ a constante de Planck dividida por $2\pi$, a energia livre de Helmholtz por átomo é dada por:

- [x] $3\kB T\ln\left[2\sinh\left(\dfrac{\hbar\omega}{2\kB T}\right)\right]$
- [ ] $3\kB T\ln\left[2\cosh\left(\dfrac{\hbar\omega}{2\kB T}\right)\right]$
- [ ] $3\kB T\ln\left[2\tanh\left(\dfrac{\hbar\omega}{2\kB T}\right)\right]$
- [ ] $\dfrac{3\kB T}{2\sinh\left(\dfrac{\hbar\omega}{2\kB T}\right)}$
- [ ] $\kB T\ln\left[2\sinh\left(\dfrac{\hbar\omega}{2\kB T}\right)\right]$

# es
En un modelo simplificado de un sólido cristalino, se supone que cada uno de los $N$ átomos de una red tiene tres modos de vibración, todos con la misma frecuencia angular $\omega$. Los modos de vibración se describen como osciladores armónicos cuánticos unidimensionales e independientes. El sólido está en contacto con un reservorio a temperatura $T$.

Si $\kB$ es la constante de Boltzmann y $\hbar$ la constante de Planck dividida entre $2\pi$, la energía libre de Helmholtz por átomo es:

# pistas
1. Los osciladores son independientes, así que sus energías libres se suman. Basta resolver uno.
2. Los niveles de un oscilador son $\hbar\omega\left(n+\frac12\right)$. La función de partición es una serie geométrica.
3. $F=-\kB T\ln Z$. Para simplificar $Z$, saca de factor común una exponencial en el denominador.

# errores

1. Es de un sistema con solo dos niveles, $\pm\frac{\hbar\omega}2$. El oscilador tiene infinitos niveles, y su suma da $\frac1{2\sinh}$. Además, faltaría el signo menos.
2. Cuando $T\to0$ tiende a cero. Debe tender a $\frac32\hbar\omega$, la energía del punto cero de los tres modos.
3. Es $3\kB T\,Z_1$. Falta el logaritmo: $f=-3\kB T\ln Z_1$.
4. Cuenta un solo modo de vibración. Cada átomo tiene tres.

# solución
**Un oscilador.** Sus niveles son $E_n=\hbar\omega\left(n+\frac12\right)$. Se define $x=\dfrac{\hbar\omega}{\kB T}$. La función de partición suma $\ee^{-E_n/(\kB T)}$ sobre todos los niveles:

$$Z_1=\sum_{n=0}^\infty\ee^{-x(n+1/2)}=\ee^{-x/2}\sum_{n=0}^\infty\left(\ee^{-x}\right)^n$$

La suma es una serie geométrica con razón $\ee^{-x}<1$, y vale $\dfrac1{1-\ee^{-x}}$:

$$Z_1=\frac{\ee^{-x/2}}{1-\ee^{-x}}$$

Se multiplica arriba y abajo por $\ee^{x/2}$, y se usa $\sinh y=\frac12(\ee^y-\ee^{-y})$:

$$Z_1=\frac1{\ee^{x/2}-\ee^{-x/2}}=\frac1{2\sinh(x/2)}$$

**Un átomo.** Tiene tres osciladores independientes, y su función de partición es $Z_1^3$. Los átomos están fijos en la red y se distinguen por su lugar, así que no hay factor $1/N!$. La energía libre por átomo es

$$f=-\kB T\ln Z_1^3=-3\kB T\ln Z_1$$

Como $-\ln\dfrac1u=\ln u$:

$$f=3\kB T\ln\left[2\sinh\left(\frac{\hbar\omega}{2\kB T}\right)\right]$$

**Comprobación.** Cuando $T\to0$, $x$ es muy grande y $2\sinh(x/2)\approx\ee^{x/2}$. Entonces $f\to3\kB T\cdot\dfrac x2=\dfrac32\hbar\omega$. Es la energía del punto cero de tres osciladores.

**Error común.** Elegir $\cosh$. Viene de otro sistema: con solo dos niveles, $\pm\hbar\omega/2$, la función de partición es $2\cosh(x/2)$. El oscilador tiene infinitos niveles.
