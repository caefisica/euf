---
title: Precesión de un espín 1/2 en un campo en la dirección x
topics: [evolucion, momento-angular]
paper: true
---
# pt
Considere uma partícula de spin $s=1/2$ sujeita a um campo magnético uniforme na direção $x$. O Hamiltoniano desse sistema é dado por

$$\hat H=\frac{\hbar\omega}{2}\hat\sigma_x=\frac{\hbar\omega}{2}\big(\ket+\bra-+\ket-\bra+\big).$$

Na equação acima, $\ket+$ e $\ket-$ representam os autoestados do operador $\hat S_z=\frac\hbar2\hat\sigma_z$ (projeção do spin na direção $z$), $\hbar$ é a constante de Planck dividida por $2\pi$, $\hat\sigma_x$ e $\hat\sigma_z$ são as matrizes de Pauli e $\omega$ é uma constante com dimensão de frequência associada à intensidade do campo. Determine o valor esperado de $\hat S_z$ em um instante de tempo $t$ considerando que a partícula é preparada em $t=0$ no estado inicial $\ket{\psi_0}=\ket-$.

- [x] $-\dfrac\hbar2\cos(\omega t)$
- [ ] $\dfrac\hbar2\cos(\omega t)$
- [ ] $\dfrac\hbar2\sen(\omega t)$
- [ ] $-\dfrac\hbar2$
- [ ] $\dfrac\hbar2$

# es
Considera una partícula de espín $s=1/2$ en un campo magnético uniforme en la dirección $x$. El Hamiltoniano de este sistema es

$$\hat H=\frac{\hbar\omega}{2}\hat\sigma_x=\frac{\hbar\omega}{2}\big(\ket+\bra-+\ket-\bra+\big).$$

En esta ecuación, $\ket+$ y $\ket-$ son los autoestados del operador $\hat S_z=\frac\hbar2\hat\sigma_z$ (proyección del espín en la dirección $z$), $\hbar$ es la constante de Planck dividida entre $2\pi$, $\hat\sigma_x$ y $\hat\sigma_z$ son las matrices de Pauli y $\omega$ es una constante con dimensión de frecuencia asociada a la intensidad del campo. Determina el valor esperado de $\hat S_z$ en un instante $t$ si la partícula se prepara en $t=0$ en el estado inicial $\ket{\psi_0}=\ket-$.

# pistas
1. $\ket-$ no es autoestado de $\hat H$, así que el estado cambia con el tiempo.
2. Como $\hat\sigma_x^2=1$, $e^{-i\theta\hat\sigma_x}=\cos\theta-i\sen\theta\,\hat\sigma_x$.
3. ¿Cuánto tiene que valer $\langle\hat S_z\rangle$ en $t=0$?

# errores
1. Es el resultado para el estado inicial $\ket+$. Con $\ket-$, en $t=0$ tiene que dar $-\hbar/2$.
2. En $t=0$ da cero, pero $\ket-$ tiene $S_z=-\hbar/2$. Una dependencia con seno aparece en la componente $y$ del espín.
3. Supone que el estado no cambia. $\ket-$ es autoestado de $\hat S_z$, no de $\hat H$, y los dos operadores no conmutan.
4. Tiene el signo de $\ket+$ y no cambia con el tiempo. El campo en $x$ hace girar el espín en el plano $yz$.

# solución
El estado evoluciona con $e^{-i\hat Ht/\hbar}$. Lo aplicamos a $\ket-$ y calculamos el promedio de $\hat S_z$.

**Operador de evolución.** Con $\theta=\omega t/2$ y $\hat\sigma_x^2=1$, las potencias pares de la exponencial suman $\cos\theta$, y las impares, $-i\sen\theta\,\hat\sigma_x$:

$$e^{-i\hat Ht/\hbar}=e^{-i\theta\hat\sigma_x}=\cos\theta-i\sen\theta\,\hat\sigma_x$$

**Estado en el instante $t$.** Como $\hat\sigma_x\ket-=\ket+$:

$$\ket{\psi(t)}=\cos\frac{\omega t}{2}\ket--i\sen\frac{\omega t}{2}\ket+$$

**Probabilidades.**

$$P_-=\cos^2\frac{\omega t}{2},\qquad P_+=\sen^2\frac{\omega t}{2}$$

**Valor esperado.** Cada resultado, $+\hbar/2$ o $-\hbar/2$, pesa con su probabilidad:

$$\langle\hat S_z\rangle=\frac\hbar2(P_+-P_-)=\frac\hbar2\left(\sen^2\frac{\omega t}{2}-\cos^2\frac{\omega t}{2}\right)$$

Con $\cos^2\theta-\sen^2\theta=\cos2\theta$:

$$\langle\hat S_z\rangle=-\frac\hbar2\cos(\omega t)$$

**Comprobación.** En $t=0$ da $-\hbar/2$, el valor de $\ket-$. En $t=\pi/\omega$ da $+\hbar/2$: el espín giró media vuelta alrededor de $x$.
